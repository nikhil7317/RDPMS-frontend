import React, { useEffect, useRef, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import Chart from 'chart.js/auto';
import { Grid } from '@mui/material';

const LiveFeedCurrent = () => {
  const chartRefcurrent = useRef({});
  const [responseData, setResponseData] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  // const { userName } = "rahul.sharma";
  let _apiresponse;
  const userdata = JSON.parse(localStorage.getItem('user'));
  console.log('userdata', userdata)
  // Utility function to group data by rsu_id
  function groupDataByRsuId(data) {
    const groupedData = {};

    data.forEach((item) => {
      const rsuId = item.rsu_id;
    
      const zone = item.station.loc_code; // Assuming there is a property called "zone" in your data
      const rsuIdZoneKey = `${rsuId}_${zone}`;
  
      if (!(rsuIdZoneKey in groupedData)) {
        groupedData[rsuIdZoneKey] = [];
      }
      groupedData[rsuIdZoneKey].push(item);
    });
    return groupedData;
  }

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
        const payload = JSON.stringify({ gearType:3});
        try {
      
          _apiresponse=await getRsuconfig(payload)
          const rsuConfig = _apiresponse.cfg_ids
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
              // deviceKeys.sort((a, b) => b.localeCompare(a));


              for (const key of deviceKeys) {
                const gears = data[key].gears;

                for (const gear of gears) {
                  const gearType = gear.type;
                  if (gearType === 3) {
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
//debugger;
        try {
       ;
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

  const combineResponses = () => {
    try {
       if (Array.isArray(responseData)) {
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
      setCombinedData(combinedData.filter(item => item.channel >= 100 && item.channel <= 199));
     // debugger;
    }
    } catch (error) {
       console.error('Error Combine Data', error);
    }
   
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
    combineResponses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseData1, responseData]);
  useEffect(() => {
    // ... Existing useEffect logic ...
    Object.values(chartRefcurrent.current).forEach((chartContainer) => {
      chartContainer.remove();
    });
    chartRefcurrent.current = {};
    if (combinedData && combinedData.length > 0) {
      const groupedData = groupDataByRsuId(combinedData);
      const rsuIds = Object.keys(groupedData);

      // Divide RSU IDs into chunks of 2 (for each row)
      const rsuIdChunks = [];
      while (rsuIds.length > 0) {
        rsuIdChunks.push(rsuIds.splice(0, 2));
      }

      // Create radar charts for each RSU ID chunk
      rsuIdChunks.forEach((rsuIdChunk) => {
        const rowContainer = document.createElement('div');
        rowContainer.style.display = 'flex';
       // rowContainer.style.marginBottom = '20px';

        rsuIdChunk.forEach(rsuId => {
          const dataForRsu = groupedData[rsuId];
          const chartContainerId = `chartContainercurrent-${rsuId}`;
          const chartContainerElement = document.getElementById(chartContainerId);
          if (chartContainerElement) {
            chartContainerElement.innerHTML = '';
          }
          const newChartContainer = document.createElement('div');
          newChartContainer.setAttribute('id', chartContainerId);
          newChartContainer.style.flex = '1';
          rowContainer.appendChild(newChartContainer);

          // Save the chart container reference
          chartRefcurrent.current[rsuId] = newChartContainer;

          // Create the chart inside the container
          const canvasElement = document.createElement('canvas');
          newChartContainer.appendChild(canvasElement);
          const rsuLabel = dataForRsu.length > 0 ? dataForRsu[0].station.loc_code : '';
          const rsuGearname =  dataForRsu.length > 0 ? dataForRsu[0].gears[0].gearGroup_name :'';
      //    debugger;
          console.log(JSON.stringify(rsuGearname))
          new Chart(canvasElement, {
            type: 'bar',
            data: {
              labels: dataForRsu.map(item => item.channels[0].name),
           
              datasets: [
                {
                
                   label:rsuLabel,
                  data: dataForRsu.map(item => (item.rms*1000).toFixed(2)),
                 backgroundColor: 'rgba(92, 90, 224, 0.2)',
                  borderColor: 'rgba(20, 12, 242, 1)',
                  borderWidth: 1
                }
              ]
            },
            options: {
              indexAxis: 'x',
              scales: {
                y: {
                  beginAtZero: true, // Start the y-axis at zero
                  title: {
                    display: true,
                    text: 'mA', // Change 'Y-Axis Label' to your desired label
                  },
                },
                x: {
                  title: {
                    display: false,
                    text: 'mA', // Change 'X-Axis Label' to your desired label
                  },
                },
              },
              responsive: true,
         
              plugins: {
                tooltip: {
                  itemSort: (a, b) => a.dataIndex - b.dataIndex,
                  callbacks: {
                    title: () => null,
                    label: context => {
                      const index = context.dataIndex;
                    
                      const item = dataForRsu[index];
                      const indianTime = new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
                      return [
                        rsuLabel,
                        `${item.channels[0].name} ${item.rms.toFixed(2)} ${item.channels[0].unit}`,
                        `Temp: ${item.temperature.toFixed(2)} ºC`,
                        `Humidity: ${item.humidity.toFixed(2)} %`,
                        `TS: ${indianTime}`
                      ];
                    }
                  }
                }
              }
            }
          });
        });

        const container = document.getElementById('chartcurrentContainer');
        if (container) {
          container.appendChild(rowContainer);
        }
      });
    } else {
      console.log('No data to render radar charts.');
    }
  }, [combinedData]);


 
  return (
    <Grid container spacing={2} >
      <Grid item xs={12} style={{ margin: "5px" }}>
        <div id="chartcurrentContainer" style={{ marginLeft: '10px',marginRight: '10px' }}></div>
      </Grid>
    </Grid>
  );
};




export default LiveFeedCurrent;
