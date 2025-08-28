import { Card, CardContent, CardHeader, Grid, Typography } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import AWSCognitoContext from 'contexts/AWSCognitoContext';
import CircularProgress from '@mui/material/CircularProgress';

const SignalGlance_copy = () => {
  const [combinedData, setCombinedData] = useState([]);
  const { userName } = useContext(AWSCognitoContext);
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

      for (const rsuId of rsuIds) {
        const trimmedRsuId = rsuId.trim();
        const payload = JSON.stringify({ rsu_id: trimmedRsuId });

        try {
          const rsuConfig = await getRsuconfig(payload);
          response.push(rsuConfig);
        } catch (error) {
          console.error('Error retrieving RSU config:', error);
        }
      }

      for (const rsuId of rsuIds) {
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

    response1.splice(0, response1.length);
    setCombinedData(combineResponses(responseData, responseData1));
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
    debugger;
    return combinedData;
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
        <Grid container spacing={2}>
          {combinedData &&
            combinedData.map((item, index) => {
              const filteredGears = item.gears.filter((gear) => gear.gearType === 3);
              if (filteredGears.length === 0) {
                return null; // Skip rendering if there are no gears with gearType === 3
              }
              const minfv = Math.min(...item.channels.map((channel) => channel.minfv));
              const maxfv = Math.min(...item.channels.map((channel) => channel.maxfv));
              //console.log(combinedData);
              return (
                <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
                  <Card style={{ margin: '5px', width: '100%' }}>
                    <CardHeader title={item.station.loc_code} />
                    <CardContent>
                      <Typography variant="h6" align="left">
                        Iot Device ID - {item.rsu_id}
                      </Typography>

                      {/* New data */}
                      {item.gears.map((gear) => {
                        if (gear.gearName.toLowerCase() === 'current') {
                          const channel = item.channels.find((channel) => channel.id === gear.channel);
                          if (channel && channel.unit === 'mA') {
                            return (
                              <Typography key={gear.gearName} variant="body1" align="left">
                                Current: {(item.rms * 1000).toFixed(2)} {channel.unit}
                              </Typography>
                            );
                          } else {
                            return (
                              <Typography key={gear.gearName} variant="body1" align="left">
                                Current: {(item.rms * 1).toFixed(2)} {channel.unit}
                              </Typography>
                            );
                          }
                        }
                      })}
                      {item.gears.map((gear) => {
                        if (gear.gearName.toLowerCase() === 'voltage') {
                          const channel = item.channels.find((channel) => channel.id === gear.channel);

                          return (
                            <Typography key={gear.gearName} variant="body1" align="left">
                              Voltage: {(item.rms * 1).toFixed(2)} {channel.unit}
                            </Typography>
                          );
                        }
                      })}
                      {item.gears.map((gear) => {
                        if (gear.gearName.toLowerCase() === 'digital') {
                          if (item.logic === 1) {
                            return (
                              <Typography key={gear.gearName} variant="body1" align="left">
                                Mode: Idle Mode
                              </Typography>
                            );
                          } else if (item.logic === 0) {
                            return (
                              <Typography key={gear.gearName} variant="body1" align="left">
                                Mode: Counting Mode
                              </Typography>
                            );
                          }
                        }
                      })}
                      <Typography variant="h6" align="left">
                        Humidity - {`${item.humidity.toFixed(2)}%`}
                      </Typography>
                      <Typography variant="h6" align="left">
                        Temperature -{`${item.temperature.toFixed(2)}°C`}
                      </Typography>
                      {item.channels.map((channel, channelIndex) => (
                        <React.Fragment key={channelIndex}>
                          {/* <TableCell align="center">{channel.zero_offset}</TableCell> */}
                          {minfv >= item.rms ? (
                            <Typography variant="body1" align="left">
                              Status: Under Limit
                            </Typography>
                          ) : maxfv <= item.rms ? (
                            <Typography variant="body1" align="left">
                              Status: Over Limit
                            </Typography>
                          ) : (
                            <Typography variant="body1" align="left">
                              Status: Normal
                            </Typography>
                          )}
                        </React.Fragment>
                      ))}

{item.channels.map((channel, channelIndex) => (
                              <React.Fragment key={channelIndex}>
                               
                                Channel Name: {channel.name}
                              </React.Fragment>
                            ))}
                      {filteredGears.map((gear, gearIndex) => (
                        <React.Fragment key={gearIndex}>
                          <Typography variant="body1" align="center">
                            {/* Additional card content */}
                          </Typography>
                        </React.Fragment>
                      ))}
                      <Typography variant="h6" align="left">
                        Updated On - {new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
        </Grid>
      )}
    </>
  );
};

export default SignalGlance_copy;
