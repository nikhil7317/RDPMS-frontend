/* eslint-disable no-debugger */
// /* eslint-disable no-debugger */
import {
  Box,
  Card,
  CardContent,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import AWSCognitoContext from 'contexts/AWSCognitoContext';
import CircularProgress from '@mui/material/CircularProgress';
import SquareIcon from '@mui/icons-material/Square';

const SignalGlance_old = () => {
  //const [combinedData, setCombinedData] = useState([]);

  var combinedDataArray = ["RGE", "HGE", "DGE", "HHGE", "DPGE", "HPR", "HHPR"];

  const { userName } = useContext(AWSCognitoContext);

  const [cartlist, setCartData] = useState({});
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    const zones = getZoneinfo().split(',');
    const response = [];
    const response1 = [];
    for (const zone of zones) {
      const payload = JSON.stringify({
        rsu_by_uname: { rsu_uname: `${userName}_${zone}` }
      });

      const responseRSU = await getRsuid(payload);
      const rsuIds = responseRSU[0].rsu_id.split(',');
      const rsu_exits = [];
      for (const rsuId of rsuIds) {
        const trimmedRsuId = rsuId.trim();
        const payload = JSON.stringify({ rsu_id: trimmedRsuId });

        try {

          const rsuConfig = await getRsuconfig(payload);
          let rsuConfigarr= [];
          rsuConfigarr.push(rsuConfig);
       
        
          try {
            for (const data of rsuConfigarr) {
              const deviceKeys = Object.keys(data);
             
        
              for (const key of deviceKeys) {
                const gears = data[key].gears;
               
                for (const gear of gears) {
                  const gearType = gear.type;
                  if (gearType === 3) {
                  //  console.log("Gear type is 3");
                  rsu_exits.push("RSU_"+key.split('-')[0]);
                    response.push(rsuConfig);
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
      }

      
      const commonElements = rsu_exits.filter(element => rsuIds.includes(element));


      for (const rsuId of commonElements) {
        const payload1 = JSON.stringify({
          critical_rsu: {
            rsu_id: rsuId
          }
        });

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
   // console.log(combinedData);
    response1.splice(0, response1.length);
   combineResponses(responseData, responseData1);
    setLoading(false); // Set loading state to false
  };

  const combineResponses = (responseData, responseData1) => {
    const combinedData = [];

    responseData1.forEach((item0) => {
      item0.forEach((item) => {
        const array = [];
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
    let p_data = processed_data(combinedData);
  
    setCartData(p_data);
    //console.log(cartlist);
    // return combinedData;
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

  const processed_data = (combinedData) => {
    const uniqueRsuIds = [...new Set(combinedData.map((item) => item.rsu_id))];
    const uniqueArray = [...new Set(uniqueRsuIds)];
    const groupedData = {};
    // const filteredResponse = combinedData.filter(
    //   (item) => uniqueArray.includes(item.rsu_id) && item.gears.some((gear) => gear.gearType === 3)
    // );
    combinedData.forEach((item) => {
      if (uniqueArray.includes(item.rsu_id)) {
        if (!groupedData[item.rsu_id]) {
          groupedData[item.rsu_id] = [item];
        } else {
          groupedData[item.rsu_id].push(item);
        }
      }
    });
    return groupedData;
  };

  useEffect(() => {
    setLoading(true); // Set loading state to true
    fetchData();
    const intervalId = setInterval(() => {
      fetchData();
    }, 60000); // call every 20 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {loading ? (
        // Render loading GIF or spinner here
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <CircularProgress />
        </div>
      ) : (
        <Box>
          <div
            style={{
              backgroundColor: '#6767A4',
              color: '#FFFFFF',
              paddingTop: '5px',
              paddingBottom: '5px',
              borderTopLeftRadius: '10px',
              borderTopRightRadius: '10px'
            }}
          >
            <div style={{ display: 'flex', margin: '5px', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <Typography variant="h3">Signal</Typography>
              <div style={{ textAlign: 'center', flex: '1' }}>
                <Typography variant="h3">Dashboard</Typography>
              </div>
            </div>
            {/* <TableCell>{`${item.humidity.toFixed(2)}%`}</TableCell>
                        <TableCell>{`${item.temperature.toFixed(2)}°C`}</TableCell> */}
          </div>
          <Paper variant="outlined">
            <Grid container spacing={2} lg={12}>
              {Object.keys(cartlist).map((rsuId) => {
                combinedDataArray = ["RGE", "HGE", "DGE", "HHGE", "DPGE", "HPR", "HHPR"];
                return (
                <Grid item key={rsuId} xs={12} sm={6} md={4} lg={4}>
                  <Card style={{ width: '100%', marginTop: '5px', minHeight: '200px' }} elevation={5}>
                    <CardContent>
                      <div>
                        {cartlist[rsuId].length > 0 && (
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="h6" style={{ fontWeight: 'bold' }}>
                              {cartlist[rsuId][0].station.loc_code}
                            </Typography>
                            {/* Rest of your table or card content */}

                            <Typography variant="h6">{`${cartlist[rsuId][0].humidity.toFixed(2)}%`}</Typography>
                            <Typography variant="h6">{`${cartlist[rsuId][0].temperature.toFixed(2)}°C`}</Typography>
                            <Typography variant="h6">
                              {new Date(cartlist[rsuId][0].ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                            </Typography>
                            {/* <TableCell>{`${item.humidity.toFixed(2)}%`}</TableCell>
                        <TableCell>{`${item.temperature.toFixed(2)}°C`}</TableCell> */}
                          </div>
                        )}

                        <TableContainer component={Paper}>
                          <Table size="small">
                            <TableHead style={{ backgroundColor: '#DFDFDF' }}>
                              <TableRow>
                                <TableCell style={{ color: '#000000' }}>&nbsp;</TableCell>
                                <TableCell style={{ color: '#000000' }}>Parameter</TableCell>
                                <TableCell style={{ color: '#000000' }}>Current Val</TableCell>
                                
                                {/* <TableCell style={{ color: '#000000' }}>Th Min</TableCell>
                                <TableCell style={{ color: '#000000' }}>Th Max</TableCell> */}
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {cartlist[rsuId].map((item, index) => {
                                const minfv = Math.min(...item.channels.map((channel) => channel.minfv));
                                const maxfv = Math.min(...item.channels.map((channel) => channel.maxfv));
                                //let freeParm=combinedDataArray;
                                return (
                                  <TableRow key={index}>
                                    {/* <TableCell>{item.station.loc_code}</TableCell> */}
                                    {/* <TableCell>{item.rsu_id}</TableCell> */}
                                    <TableCell>
                                      {item.channels.map((channel, channelIndex) => (
                                        <React.Fragment key={channelIndex}>
                                          {minfv >= item.rms ? (
                                            <SquareIcon color="error" />
                                          ) : maxfv <= item.rms ? (
                                            <SquareIcon color="error" />
                                          ) : (
                                            <SquareIcon color="success" />
                                          )}
                                        </React.Fragment>
                                      ))}
                                    </TableCell>
                                    <TableCell>
                                    
                                    {item.channels.map((channel, channelIndex) => {
                                     combinedDataArray = combinedDataArray.filter(item => item !== channel.name)

                                  return ( <React.Fragment key={channelIndex}>{channel.name}</React.Fragment>);
                                    })}
                                    </TableCell>
                                    <TableCell>
                                      {item.gears.map((gear) => {
                                        if (gear.gearName.toLowerCase() === 'current') {
                                          const channel = item.channels.find((channel) => channel.id === gear.channel);
                                          if (channel && channel.unit === 'mA') {
                                            return `${(item.rms * 1000).toFixed(2)} ${channel.unit}`;
                                          } else {
                                            return `${(item.rms * 1).toFixed(2)} ${channel.unit}`;
                                          }
                                        } else if (gear.gearName.toLowerCase() === 'voltage') {
                                          const channel = item.channels.find((channel) => channel.id === gear.channel);
                                          return `${(item.rms * 1).toFixed(2)} ${channel.unit}`;
                                        } else if (gear.gearName.toLowerCase() === 'digital') {
                                          if (item.logic === 1) {
                                            return 'Idle Mode';
                                          } else if (item.logic === 0) {
                                            return 'Counting Mode';
                                          }
                                        }
                                        return null; // Handle the case when neither current nor voltage gear is found
                                      })}
                                    </TableCell>
                                    
                                    {/* <TableCell>{minfv}</TableCell>
                                    <TableCell>{maxfv}</TableCell> */}
                                   </TableRow>
                                );
                                
                              })}

                             {combinedDataArray.map((a,index) => {
                            return ( 
                              <TableRow key={index}>
                              <TableCell><SquareIcon color="info" /></TableCell>
                              <TableCell>{a}</TableCell>
                              <TableCell>--</TableCell>
                              {/* <TableCell>--</TableCell>
                              <TableCell>--</TableCell> */}
                              </TableRow>
                            
                            );
                           })
                           
                         }
                          </TableBody>

                        <TableBody>
                        

                        </TableBody>

                          </Table>
                        </TableContainer>
                      </div>
                    </CardContent>
                  </Card>
                </Grid>
              )})}
            </Grid>
          </Paper>
        </Box>
      )}
    </>
  );
};

export default SignalGlance_old;
