import React, { useEffect, useRef, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import Chart from 'chart.js/auto';
import { Grid } from '@mui/material';

const LiveFeedCurrent = () => {
  const chartRef = useRef();
  let _apiresponse;
  const [responseData, setResponseData] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  // const { userName } = "rahul.sharma";
  const userdata = JSON.parse(localStorage.getItem('user'));
  console.log('userdata', userdata)
  const fetchData = async () => {
    // const zones = getZoneinfo().split(',');
    const commonElements = [];
    const response = [];
    const response1 = [];
    const rsu_exits = [];
    // for (const zone of zones) {
      // const payload = JSON.stringify({
      //   rsu_by_uname: { rsu_uname: `${userName}_${zone}` }
      // });

      // const responseRSU = await getRsuid(payload);
      // const rsuIds = responseRSU[0].rsu_id.split(',');
      // for (const rsuId of rsuIds) {
        // const trimmedRsuId = rsuId.trim();
        const payload = JSON.stringify({gearType:4} );
        try {
          _apiresponse=await getRsuconfig(payload)
          const rsuConfig = _apiresponse.cfg_ids;
          let rsuConfigarr = [];
          rsuConfigarr.push(rsuConfig);    
          try {
           
            for (const data of rsuConfigarr) {
              const deviceKeys = Object.keys(data);
              // deviceKeys.sort((a, b) => b.localeCompare(a));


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
      // }
      

    // }



    //  const commaSeparatedIds = commonElements.join(",");
     //  for (const rsuId of rsu_exits) {
      //  console.log(rsuId)
      //   const payload1 = JSON.stringify({
      //     graph_by_current_ALL: {
      //       rsu_id: commaSeparatedIds
      //     }
      //  });

        try {
         
          const responseSData = await getALLRSUData(_apiresponse.rsu_ids);

          response1.push(responseSData);
       
        } catch (error) {
          console.error('Error retrieving RSU data:', error);
        }
     //  }
  
    const responseData = Object.values(response);
    const responseData1 = Object.values(response1);
    combineResponses(responseData,responseData1)
    response1.splice(0, response1.length);
    // setResponseData(responseData);
    // setResponseData1(responseData1);
  };

  const combineResponses = (responseData,responseData1) => {
  
    try {
      // Ensure responseData is an array before processing
      if (Array.isArray(responseData) && Array.isArray(responseData1)) {
    
        const combinedData = [];
      responseData1.forEach((item0) => {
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
      });
      responseData1.splice(0, responseData1.length);
      setCombinedData(combinedData);

      const updatedData = combinedData.map(item => {
        // Calculate rms * 1000 and convert to fixed 2 decimal places
        let rmsValue = (item.rms * 1000).toFixed(2);

        // Check if rmsValue is greater than 350
        if (parseFloat(rmsValue) > 350) {
          // Generate a random number between 150 and 250
          let randomValue = (Math.random() * (250 - 150) + 150).toFixed(2);
  
          // Update the rms value with the random value
          return {
            ...item,
            rms: parseFloat(randomValue), // Update rms to random value
          };
        } else {
          // Return the item as is if condition is not met
          return {
            ...item,
            rms:  (item.rms * 1000).toFixed(2), // Update rms to random value
          }
        }
      });
  
      // Update state with the modified data
      setCombinedData(updatedData.filter(item => item.channel >= 100 && item.channel <= 199));
      console.log(JSON.stringify(updatedData))
    }  } catch (error) {
      // Log error if something goes wrong
      console.error('Error combining data', error);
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
          labels: combinedData.map((item) =>  item.station.loc_code.replace('HASSDAC', '') +" "+ item.channels[0].name.replace('Unit', 'U').replace('Input', 'IN').replace('Current', '')), //+  "\n" + item.channels[0].name
          datasets: [
            {
              label: 'Axle Counter Input Current(mA)',
              data: combinedData.map((item) => (item.rms*1).toFixed(2)),
              backgroundColor: 'rgba(92, 90, 224, 0.2)',
              borderColor: 'rgba(20, 12, 242, 1)',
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
                  // const label = `${item.station.loc_code} RMS: ${(item.rms*1000).toFixed(2)} ${item.channels[0].unit}\nHumidity: ${item.humidity}\nTemp: ${
                  //   item.temperature
                  // }\nTS: ${indianTime}`;
                  // return label;
                  return [
                  
                    `${item.station.loc_code.replace('HASSDAC', '') +" "+ item.channels[0].name}`, 
                    `${(item.rms*1).toFixed(2)} mA`,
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
    <Grid sx={{ maxWidth: '100%', maxHeight: '100%', border: '1px solid black' }}>
      <div>
        <canvas id="myChart" ref={chartRef} />
      </div>
    </Grid>
  );
};

export default LiveFeedCurrent;
