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
import React, { useEffect, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import CircularProgress from '@mui/material/CircularProgress';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import WaterIcon from '@mui/icons-material/Water';

const SignalGlance = () => {
  let _apiresponse;
  var sortingArrglo = ['RGE', 'HGE', 'DGE', 'HHGE'];
  var sortingArrglrelay = ['RGE', 'HPR', 'DPR', 'HHPR'];

  // const { userName } = useContext(AWSCognitoContext);

  const userdata = JSON.parse(localStorage.getItem('user'));
  console.log('userdata', userdata)
  const [cardDatalist, setCardDatalist] = useState({});
  const [cartlist, setCartData] = useState({});
  const [sgnallistlist, setCartSignalList] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    const commonElements = [];

    // const zones = getZoneinfo().split(',');
    // console.log('zones',zones)
    const response = [];
    const response1 = [];
    /// for (const zone of zones) {
    //  const payload = JSON.stringify({
    //   rsu_by_uname: { rsu_uname: `${userdata.firstname}_${zone}` }
    //   });
    // const responseRSU = await getRsuid(payload);
    // const responseRSU = "RSU_25";


    // const rsuIds = responseRSU[0].rsu_id.split(',');

    const rsu_exits = [];


    // for (const rsuId of rsuIds) {
    //const trimmedRsuId = rsuIds.trim();
    //const payload = JSON.stringify({ rsuIds: rsuIds });
    const payload = JSON.stringify({ gearType: 3 });

    try {
      //debugger;
      _apiresponse = await getRsuconfig(payload);

      const rsuConfig = _apiresponse.cfg_ids;
      let rsuConfigarr = [];
      rsuConfigarr.push(rsuConfig);
      try {
        for (const data of rsuConfigarr) {

          const deviceKeys = Object.keys(data);
          //deviceKeys.sort((a, b) => b.localeCompare(a));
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
    //}

    // }

    // const commonElements = rsu_exits.filter(element => rsuIds.includes(element));

    //  const commaSeparatedIds = commonElements.join(",");



    try {

      const responseSData = await getALLRSUData(_apiresponse.rsu_ids);
      response1.push(responseSData);
      //debugger;
    } catch (error) {
      console.error('Error retrieving RSU config:', error);
    }
    const responseData = Object.values(response);
    const responseData1 = Object.values(response1);

//debugger;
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
              console.log(array.find((data) => data.cfg_id));
              console.log(item.cfg_id);
              const matchingItem = array.find((data) => data.cfg_id === item.cfg_id);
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



    for (const rsuId in p_data) {
      
      if (Object.prototype.hasOwnProperty.call(p_data, rsuId)) {
        const rsuData = p_data[rsuId];

        for (let i = 0; i < rsuData.length; i++) {
          const gears = rsuData[i].gears;
          let gearsName;
          if (gears.some(gear => gear.gearGroup_name)) {
            const gearGroup = rsuData[i].gears[0].gearGroup_name;
            const dynamicRsuId = rsuId;

            // Split the gearGroup_name by "_"
            const gearParts = gearGroup.split("_");

            gearsName = gearParts[0];
            // Check if the second part is equal to "RR"
            if (gearParts[1] === "RR") {

              const newObj = {
                // Add properties of the matched object

                ts: rsuData[i].ts,
                peak: rsuData[i].peak,
                cfg_id: rsuData[i].cfg_id,
                rms: rsuData[i].rms,
                ttl: rsuData[i].ttl,
                humidity: rsuData[i].humidity,
                aws_ts: rsuData[i].ts,
                station_code: rsuData[i].station_code,
                temperature: rsuData[i].temperature,
                rsu_id: dynamicRsuId,
                channel: rsuData[i].channel,
                station: {
                  name: rsuData[i].station.name,
                  code: rsuData[i].station.code,
                  loc_code: rsuData[i].station.loc_code + "_" + gearsName + "_" + gearParts[1]
                },
                channels: [
                  {
                    zero_offset: rsuData[i].channels[0].zero_offset,
                    unit: rsuData[i].channels[0].unit,
                    minfv: rsuData[i].channels[0].minfv,
                    name: rsuData[i].channels[0].name,
                    fault: rsuData[i].channels[0].fault,
                    maxfv: rsuData[i].channels[0].maxfv,
                    meas_type: rsuData[i].channels[0].meas_type,
                    id: rsuData[i].channels[0].id,
                    divider_ratio: rsuData[i].channels[0].divider_ratio,
                    calibration: rsuData[i].channels[0].calibration
                  }
                ],
                gears: [
                  {
                    gearName: rsuData[i].gears[0].gearName,
                    channel: rsuData[i].gears[0].channel,
                    gearType: rsuData[i].gears[0].gearType,
                    gearGroup_name: rsuData[i].gears[0].gearGroup_name
                  }
                ]

              };
              delete p_data[rsuId]
              // Print the new object
              if (!p_data[rsuId + "_" + gearsName]) {
                p_data[rsuId + "_" + gearsName] = [];

              }

              p_data[rsuId + "_" + gearsName].push(newObj);
              console.log(newObj);
            }
          }

        }
      }
    }



    const finalsortedResponse = sortObjectsByTimeDescending(p_data)
     //debugger;
    setCartData(Object.fromEntries(finalsortedResponse));



    const groupedData = {};
    var cartArray = [];
    for (const rsu in Object.fromEntries(finalsortedResponse)) {
      groupedData[rsu] = {};
      for (const entry of Object.fromEntries(finalsortedResponse)[rsu]) {
        for (const channel of entry.channels) {
          const channelName = channel.name;

          if (!(channelName in groupedData[rsu])) {
            groupedData[rsu][channelName] = {};
          }
          if (!("rsu_values" in groupedData[rsu][channelName])) {
            groupedData[rsu][channelName]["rsu_values"] = [];
          }

          if (!("rsu_data" in groupedData[rsu][channelName])) {
            groupedData[rsu][channelName]["rsu_data"] = [];
          }

          groupedData[rsu][channelName]["rsu_data"].push({
            ts: entry.ts,
            
            location: entry.station.loc_code,
            humidity: entry.humidity,
            temperature: channel.unit
          });



          groupedData[rsu][channelName]["rsu_values"].push({
            ts: entry.ts,
            value: entry.rms,
            unit: channel.unit
          });

        }
      }

      setCardDatalist(groupedData);
      
      cartArray.push(groupedData);
      //debugger;

    }

    var sortingArr = ['RGE', 'HGE', 'DGE', 'HHGE'];
    var sortingArrr = ['RGE', 'HPR', 'DPR', 'HHPR'];
    if (cartArray.length > 0) {

      var array = cartArray[0];
      let data_arrayv = [];
      let data_arraya = [];
      let data_array_relay = [];
      let final_array = [];
      for (let key in array) {
        let value;
        value = array[key];
        for (let key2 in value) {
          let data_obj = {};
          let value2 = value[key2];
          var v_data = value2.rsu_values.filter(single => single.unit.toLowerCase() === "v")
          var a_data = value2.rsu_values.filter(single => single.unit.toLowerCase() === "a" || single.unit.toLowerCase() === "ma")
          if (v_data.length > 0) {
            data_obj.rsu_id = key;
            data_obj.channel_name = key2;
            data_obj.unit = v_data[0].unit;
            data_obj.value = v_data[0].value.toFixed(2);
            if (key2 == "DPR" || key2 == "HPR" || key2 == "HHPR") {
              data_array_relay.push(data_obj);
            } else {
              data_arrayv.push(data_obj);
            }

            console.log("data_arrayv" + data_arrayv);
          }

          if (a_data.length > 0) {
            var data_obj_a = {};
            data_obj_a.rsu_id = key;
            data_obj_a.channel_name = key2;
            data_obj_a.unit = a_data[0].unit;
            data_obj_a.value = (a_data[0].value * 1000).toFixed(2);
            data_arraya.push(data_obj_a);
          }

        }
      }


      data_arrayv.sort(function (a, b) {
        return sortingArr.indexOf(a.channel_name) - sortingArr.indexOf(b.channel_name);
      });

      data_arraya.sort(function (a, b) {
        return sortingArr.indexOf(a.channel_name) - sortingArr.indexOf(b.channel_name);
      });

      data_array_relay.sort(function (a, b) {
        return sortingArrr.indexOf(a.channel_name) - sortingArrr.indexOf(b.channel_name);
      });

      final_array.push(data_arrayv);
      final_array.push(data_arraya);
      final_array.push(data_array_relay);


      setCartSignalList(final_array);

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

  const processed_data = (combinedData) => {
    const uniqueRsuIds = [...new Set(combinedData.map((item) => item.rsu_id))];
    const uniqueArray = [...new Set(uniqueRsuIds)];

    const groupedData = {};

    combinedData.forEach((item) => {
      if (uniqueArray.includes(item.rsu_id)) {

        if (!groupedData[item.rsu_id]) {
          groupedData[item.rsu_id] = [item];
        } else {
          groupedData[item.rsu_id].push(item);
        }
      }
    });
    console.log('grouped Data',groupedData)
    return groupedData;
   
  };

  useEffect(() => {
    setLoading(true); // Set loading state to true
    fetchData();
    const intervalId = setInterval(() => {
      fetchData();
    }, 50000); // call every 30 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function sortObjectsByTimeDescending(data) {

    const allTs = [];
    for (const key in data) {
      const rsuArray = data[key];
      for (const obj of rsuArray) {
        allTs.push(obj.ts);
      }
    }

    const sortedKeys = Object.keys(data).sort((a, b) => {
      const rsuA = data[a];
      const rsuB = data[b];

      // Get the latest "ts" value for each RSU
      const latestTsA = Math.max(...rsuA.map(obj => obj.ts));
      const latestTsB = Math.max(...rsuB.map(obj => obj.ts));

      // Sort in descending order (latest ts comes first)
      return latestTsB - latestTsA;
    });

    const sortedResult = new Map();
    for (const key of sortedKeys) {
      sortedResult.set(key, data[key]);
    }

    return sortedResult;
  }

  return (<>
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
        </div>
        <Paper variant="outlined">
          <Grid container spacing={2} lg={12}>
            {Object.keys(cardDatalist).map((rsuId) => (
              
              <Grid item key={rsuId} xs={12} sm={6} md={6} lg={6}>
                <Card style={{ width: '100%', marginTop: '5px', minHeight: '200px' }} elevation={5}>
                  <CardContent>
                    <div style={{ backgroundColor: "#B9B9B9" }}>
                      {cartlist[rsuId].length > 0 && (
                        
                        <>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginLeft: '10px', marginRight: '10px', marginTop: '10px' }}>
                            <Typography variant="h6" style={{ fontWeight: 'bold' }}>
                              {/* {cartlist[rsuId][0].rsu_id} */}
                              {cartlist[rsuId][0].station.loc_code}
                              
                            </Typography>
                            {/* <Typography variant="h6">
                             3 Aspects
                            </Typography> */}
                            <Typography variant="h6">
                              <WatchLaterIcon sx={{ marginBottom: '-5px' }} /> {new Date(cartlist[rsuId][0].ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                            </Typography>

                          </div>
                          <div style={{ display: 'flex', marginLeft: '10px', marginRight: '10px', justifyContent: 'space-between' }}>


                            <Typography variant="h6"><WaterIcon sx={{ marginBottom: '2px', color: 'blue' }} />{`${cartlist[rsuId][0].humidity.toFixed(2)}%`}</Typography>
                            <Typography variant="h6"><DeviceThermostatIcon sx={{ marginBottom: '2px', color: 'red' }} />{`${cartlist[rsuId][0].temperature.toFixed(2)}°C`}</Typography>
                          </div>
                        </>
                      )}

                      <TableContainer component={Paper}>
                        <Table size="small">
                          <TableHead style={{ backgroundColor: '#DFDFDF' }}>
                            <TableRow>
                              <TableCell align="center" style={{ color: '#000000', position: 'relative' }}>
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

                                </div>
                              </TableCell>
                              <TableCell align="center" style={{ color: '#000000', position: 'relative' }}>
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'red', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                  <span style={{ fontSize: '12px' }}>R</span>
                                </div>
                              </TableCell>

                              <TableCell align="center" style={{ color: '#000000', position: 'relative' }}>
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'yellow', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                  <span style={{ fontSize: '12px' }}>Y</span>
                                </div>
                              </TableCell>
                              <TableCell align="center" style={{ color: '#000000', position: 'relative' }}>
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'green', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                  <span style={{ fontSize: '12px' }}>G</span>
                                </div>
                              </TableCell>


                              <TableCell align="center" style={{ color: '#000000', position: 'relative' }}>
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'yellow', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                  <span style={{ fontSize: '12px' }}>YY</span>
                                </div>
                              </TableCell>

                            </TableRow>
                          </TableHead>
                          <TableBody>
                            <TableRow>
                              <TableCell sx={{ overflowWrap: 'break-word' }}>Signal <br></br> Voltage</TableCell>

                              {sortingArrglo ? (
                                sortingArrglo.map((value, index) => {
                                  var rowv = sgnallistlist[0].find(element => element.rsu_id === rsuId && element.channel_name === value)
                                  if (rowv) {
                                    return (
                                      <TableCell align="left" key={rowv.channel_name}>
                                        <span style={{ color: 'blue' }}>
                                          {rowv.value}{rowv.unit}
                                        </span>

                                        <br></br>{rowv.channel_name}

                                      </TableCell>
                                    );
                                  } else {
                                    return (
                                      <TableCell align="left" key={index}>
                                        <span style={{ color: 'blue' }}>
                                          ---
                                        </span>

                                        <br></br>---

                                      </TableCell>
                                    );
                                  }
                                })
                              ) : (
                                <TableRow>
                                  <TableCell>-</TableCell>
                                </TableRow>
                              )}

                            </TableRow>


                            <TableRow>
                              <TableCell sx={{ overflowWrap: 'break-word' }}>Signal <br></br> Current</TableCell>
                              {sortingArrglo ? (
                                sortingArrglo.map((value, index) => {
                                  var rowa = sgnallistlist[1].find(element => element.rsu_id === rsuId && element.channel_name === value)
                                  if (rowa) {
                                    return (
                                      <TableCell align="left" key={rowa.channel_name}>
                                        <span style={{ color: 'blue' }}>
                                          {rowa.value}{rowa.unit}
                                        </span>

                                        <br></br>{rowa.channel_name}

                                      </TableCell>
                                    );
                                  } else {
                                    return (
                                      <TableCell align="left" key={index}>
                                        <span style={{ color: 'blue' }}>
                                          ---
                                        </span>

                                        <br></br>---

                                      </TableCell>
                                    );
                                  }
                                })
                              ) : (
                                <TableRow>
                                  <TableCell>-</TableCell>
                                </TableRow>
                              )}

                            </TableRow>

                            <TableRow>
                              <TableCell sx={{ overflowWrap: 'break-word' }}>Relay <br></br> Voltage</TableCell>
                              {sortingArrglrelay ? (
                                sortingArrglrelay.map((value, index) => {
                                  var rowr = sgnallistlist[2].find(element => element.rsu_id === rsuId && element.channel_name === value)
                                  if (rowr) {
                                    return (
                                      <TableCell align="left" key={rowr.channel_name}>
                                        <span style={{ color: 'blue' }}>
                                          {rowr.value}{rowr.unit}
                                        </span>

                                        <br></br>{rowr.channel_name}

                                      </TableCell>
                                    );
                                  } else {
                                    return (
                                      <TableCell align="left" key={index}>
                                        <span style={{ color: 'blue' }}>
                                          ---
                                        </span>

                                        <br></br>---

                                      </TableCell>
                                    );
                                  }
                                })
                              ) : (
                                <TableRow>
                                  <TableCell>-</TableCell>
                                </TableRow>
                              )}

                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </div>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Box>
    )}
  </>
  );
};

export default SignalGlance;
