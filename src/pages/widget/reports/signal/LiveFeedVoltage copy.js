import React, { useContext, useEffect, useRef, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import AWSCognitoContext from 'contexts/AWSCognitoContext';
import Chart from 'chart.js/auto';
import { Grid } from '@mui/material';

const LiveFeedVolatageSignal = () => {
  const chartRef = useRef();
  const [responseData, setResponseData] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  const { userName } = useContext(AWSCognitoContext);

  const fetchData = async () => {
    const zones = getZoneinfo().split(',');
    const response = [];
    const response1 = [];
          const rsu_exits = [];
    for (const zone of zones) {
      const payload = JSON.stringify({
        rsu_by_uname: { rsu_uname: `${userName}_${zone}` }
      });

      const responseRSU = await getRsuid(payload);
      const rsuIds = responseRSU[0].rsu_id.split(',');
      for (const rsuId of rsuIds) {
        // console.log(rsuId);
        const trimmedRsuId = rsuId.trim();
        const payload = JSON.stringify({ rsu_id: trimmedRsuId });
        try {
          const rsuConfig = await getRsuconfig(payload);
          
         
            const sortedArray = Object.entries(rsuConfig)
            .sort(([keyA], [keyB]) => keyB.localeCompare(keyA))
            .reduce((acc, [key, value]) => {
              acc[key] = value;
              return acc;
            }, {});
          response.push(sortedArray);
        } catch (error) {
          console.error('Error retrieving RSU config:', error);
        }
      }



         for (const data of response) {
                const deviceKeys = Object.keys(data);
               
          
                for (const key of deviceKeys) {
                  const gears = data[key].gears;
                 
                  for (const gear of gears) {
                    const gearType = gear.type;
                    debugger;
                    if (gearType === 3) {
                    //  console.log("Gear type is 3");
                    rsu_exits.push("RSU_"+key.split('-')[0]);
                      
                      break;
                      // Perform your desired operations with the gear type
                    }
                    break;
                  }
                  break;
                }
              //  break;
              }

      for (const rsuId of rsu_exits) {
        const payload1 = JSON.stringify({
          graph_by_voltage_ALL: {
            rsu_id: rsuId
          }
        });
        debugger;
        try {
          const responseSData = await getALLRSUData(payload1);
          response1.push(responseSData);
        } catch (error) {
          console.error('Error retrieving RSU config:', error);
        }
      }
    }
    const responseData = Object.values(response);
    const responseData1 = Object.values(response1);
    response1.splice(0, response1.length);
    setResponseData(responseData);
    setResponseData1(responseData1);
  };

  const combineResponses = () => {
    if (Array.isArray(responseData)) {
    
        const combinedData = [];
      responseData1.forEach((item0) => {
        item0.forEach((item) => {
          let array = [];
          for (const item1 of responseData) {
            for (const key in item1) {
              if (key === item.cfg_id) {
                array.push(item1[key]);
                const matchingItem = array.find((data) => data.cfg_id === item.cfg_id && data.channel === item.id);
                const matchingChannels = combineChannels(array, item.cfg_id, item.channel);
                const combineGear = combineGears(array, item.cfg_id, item.channel);
                if (matchingItem) {
                  combinedData.push({ ...item, station: matchingItem.station, channels: matchingChannels, gears: combineGear });
                }

                break;
              }
            }
          
          }
        });
      });
      responseData1.splice(0, responseData1.length);
      setCombinedData(combinedData);
      //console.log(JSON.stringify(combinedData))
    }
  };

const combineGears = (responseData, cfgId, channelId) => {
    const configurations = [];
    const matchingItem = responseData.find((data) => data.cfg_id === cfgId);
    if (matchingItem) {
      for (const gear of matchingItem.gears) {
        const matchingChannel = gear.channels.includes(channelId);
        if (matchingChannel) {
          configurations.push({
            gearName: gear.name,
            channel: channelId,
            gearType: gear.type,
            gearGroup_name: gear.group_name
          });
        }
      }
    }
    return configurations;
  };

  const combineChannels = (responseData, cfgId, channelId) => {
    const configurations = [];
    const matchingItem = responseData.find((data) => data.cfg_id === cfgId);
      if (matchingItem) {
      for (const channel of matchingItem.channels) {
        if (channel.id === channelId) {
          configurations.push(channel);
          return configurations;
        }
      }
    }
    return [];
  };

  useEffect(() => {
    fetchData();
    const intervalId = setInterval(() => {
      fetchData();
    }, 40000); // call every 40 seconds
    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // other code
    // fetchData();
    combineResponses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseData1, responseData]);

  useEffect(() => {
    if (combinedData && chartRef.current) {
      // eslint-disable-next-line no-debugger
  
      const chartInstance = Chart.getChart(chartRef.current);
      if (chartInstance) {
        chartInstance.destroy();
      }
      const myChartRef = chartRef.current;
      new Chart(myChartRef, {
        type: 'radar',
        data: {
          labels: combinedData.map((item) => item.station.loc_code),
          datasets: [
            {
              label: 'Input Voltage(V)',
              data: combinedData.map((item) => item.rms),
              backgroundColor: 'rgba(15,252,98, 0.2)',
              borderColor: 'rgba(6, 207, 76, 1)',
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            tooltip: {
              itemSort: (a, b) => a.dataIndex - b.dataIndex,
              callbacks: {
                title: () => null,
                label: (context) => {
                  const index = context.dataIndex;
                  const item = combinedData[index];
                  const indianTime = new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
                  const label = `RMS: ${item.rms.toFixed(2)} ${item.channels[0].unit}\nHumidity: ${item.humidity}\nTemp: ${
                    item.temperature
                  }\nTS: ${indianTime}`;
                  return label;
                }
              }
            }
          }
        }
      });
    }
  }, [combinedData]);

  return (
    <Grid sx={{ maxWidth: '100%', maxHeight: '100%', border: '1px solid black' }}>
      <div>
        <canvas id="myChart" ref={chartRef} />
      </div>
    </Grid>
  );
};

export default LiveFeedVolatageSignal;
