import React, { useEffect, useRef, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import Chart from 'chart.js/auto';
import CircularProgress from '@mui/material/CircularProgress';
import { Grid } from '@mui/material';
import { get } from 'lodash';

const LiveFeedVolatage = () => {
  const chartRef = useRef();
  let _apiresponse;
  const [responseData, setResponseData] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  
  // const { userName } = "rahul.sharma";
  const userdata = JSON.parse(localStorage.getItem('user'));
  //console.log('userdata', userdata)
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    // const zones = getZoneinfo().split(',');
    const commonElements = [];
    const response = [];
    const response1 = [];
    const rsu_exits = [];
  
        const payload = JSON.stringify({ gearType:4 });
        try {
         
          _apiresponse=await getRsuconfig(payload)
          const rsuConfig = _apiresponse.cfg_ids;
          let rsuConfigarr = [];
          rsuConfigarr.push(rsuConfig);




          // const sortedArray = Object.entries(rsuConfig)
          //   .sort(([keyA], [keyB]) => keyB.localeCompare(keyA))
          //   .reduce((acc, [key, value]) => {
          //     acc[key] = value;
          //     return acc;
          //   }, {});
          // response.push(sortedArray);
       

    
          try {
            for (const data of rsuConfigarr) {
              const deviceKeys = Object.keys(data);
              deviceKeys.sort((a, b) => b.localeCompare(a));


              for (const key of deviceKeys) {
                const gears = data[key].gears;

                for (const gear of gears) {
                  const gearType = gear.type;
                  if (gearType === 4) {
                    //  console.log("Gear type is 3");
                    rsu_exits.push("RSU_" + key.split('-')[0]);

                    response.push(rsuConfig);
                    if (!commonElements.includes(rsu_exits)) {
                      commonElements.push(rsu_exits);
                    }
                    break;
                    // Perform your desired operations with the gear type
                  }
                  break;
                }
                break;
              }
              break;
            }
          } catch (error) {
            console.error("Error parsing JSON:", error);
          }


         } catch (error) {
          console.error('Error retrieving RSU config:', error);
        }
        try {
          const responseSData = await getALLRSUData(_apiresponse.rsu_ids);

          response1.push(responseSData);
       
        } catch (error) {
          console.error('Error retrieving RSU data:', error);
        }
     //  }
  
    const responseData = Object.values(response);
    const responseData1 = Object.values(response1);
    response1.splice(0, response1.length);
    setResponseData(responseData);
    setResponseData1(responseData1);
  };

  const combineResponses = () => {
    if (Array.isArray(responseData)) {
    
        const combinedData = [];
        if (responseData1 && Array.isArray(responseData1)) {
          responseData1.forEach((item0) => {
              // Ensure that item0 is an array and not null or undefined
              if (item0 && Array.isArray(item0)) {
        item0.forEach((item) => {
          let array = [];
          for (const item1 of responseData) {
            for (const key in item1) {
              if (key === item.cfg_id) {
                array.push(item1[key]);
                const matchingItem = array.find((data) => data.cfg_id === item.cfg_id );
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
      }
      });
    }
      responseData1.splice(0, responseData1.length);
    //  combinedData.filter(item => item.channel >= 100 && item.channel <= 199);
      setCombinedData(combinedData.filter(item => item.channel >= 200 && item.channel <= 299));
      setLoading(false)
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
          labels: combinedData.map((item) =>  item.station.loc_code.replace('HASSDAC', '') +" "+ item.channels[0].name.replace('Unit', 'U').replace('Input', 'IN').replace('Voltage', '')), //+  "\n" + item.channels[0].name
          datasets: [
            {
              label: 'Axle Counter Input Voltage(V)',
              data: combinedData.map((item) => item.rms.toFixed(2)),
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
                  // const label = `${item.station.loc_code} RMS: ${item.rms.toFixed(2)} ${item.channels[0].unit}\nHumidity: ${item.humidity}\nTemp: ${
                  //   item.temperature
                  // }\nTS: ${indianTime}`;
                  // return label;
                  console.log(JSON.stringify(item.channels[0].name));
                  return [
                  
                    `${item.station.loc_code.replace('HASSDAC', '') +" "+ item.channels[0].name}`, 
                
                    `${item.rms.toFixed(2)} V`,
                    `Temprature: ${item.temperature.toFixed(2)} ºC`,
                    `Humidity: ${item.humidity.toFixed(2)} %`,
                    `Timestamp: ${indianTime}`
                  ];
                }
              }
            }
          }
        }
      });
    }
  }, [combinedData]);

  return (
    <>
    {loading ? (
      // Render loading GIF or spinner here
     
        <CircularProgress />
      
    ) : (
    <Grid sx={{ maxWidth: '100%', maxHeight: '100%', border: '1px solid black' }}>
      
      <div>
        <canvas id="myChart" ref={chartRef} />
      </div>
             
    </Grid>
  )}
  </>
  );
};

export default LiveFeedVolatage;
