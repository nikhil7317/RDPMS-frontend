import './VerticalLine.css'; // Import CSS file for styling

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
import React, { useEffect, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid } from '_api/rsuAPI';

//import AWSCognitoContext from 'contexts/AWSCognitoContext';
import CircularProgress from '@mui/material/CircularProgress';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
// import SquareIcon from '@mui/icons-material/Square';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import WaterIcon from '@mui/icons-material/Water';
import { styled } from '@mui/system';

const StyledTable = styled(Table)({
  fontSize: '14px' // Adjust the font size as needed
});

const StyledTableCell = styled(TableCell)({
  fontSize: 'inherit' // Inherit the font size from the parent table
});
const WidgetStatistics = () => {
  //const [combinedData, setCombinedData] = useState([]);
  let  _apiresponse ;
  var combinedDataArray = [
    'Unit 1 - Input Voltage',
    'Unit 1 - Input Current',
    'Unit 2 - Input Voltage',
    'Unit 2 - Input Current',
    'VPR Voltage',
    'VPR Current'
  ];

  const sortOrder = [
    'VPR Voltage',
    'VPR Current',
    'Unit 1 - Input Voltage',
    'Unit 1 - Input Current',
    'Unit 2 - Input Voltage',
    'Unit 2 - Input Current'
  ];

  

  const [cartlist, setCartData] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const commonElements = [];
    //const zones = getZoneinfo().split(',');
    const response = [];
    const response1 = [];
    // for (const zone of zones) {
    //   const payload = JSON.stringify({
    //     rsu_by_uname: { rsu_uname: `${userName}_${zone}` }
    //   });

      const rsu_exits = [];
      //for (const rsuId of rsuIds) {
      //  const trimmedRsuId = rsuId.trim();
       
      const payload = JSON.stringify({ gearType: 4 });
        try {
         
          _apiresponse = await getRsuconfig(payload);
          const rsuConfig =_apiresponse.cfg_ids;
          let rsuConfigarr = [];
         
          rsuConfigarr.push(rsuConfig);

          try {
            for (const data of rsuConfigarr) {
              const deviceKeys = Object.keys(data);
           //   deviceKeys.sort((a, b) => b.localeCompare(a));

              for (const key of deviceKeys) {
                const gears = data[key].gears;

                for (const gear of gears) {
                  const gearType = gear.type;

                  if (gearType === 4) {
                    //  console.log("Gear type is 4");
                    rsu_exits.push('RSU_' + key.split('-')[0]);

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
            console.error('Error parsing JSON:', error);
          }
        } catch (error) {
          console.error('Error retrieving RSU config:', error);
        }
           //}
       // }

    // const commaSeparatedIds = commonElements.join(',');

    // const payload1 = JSON.stringify({
    //   glance_array: {
    //     rsu_id: commaSeparatedIds
    //   }
    // });

    try {
     // const payloadRSUData = JSON.stringify({ rsuIds });
   
      const responseSData = await getALLRSUData(_apiresponse.rsu_ids);

   
      response1.push(responseSData);
     
    } catch (error) {
      console.error('Error retrieving RSU config:', error);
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

    const defaultValue = '--'; // Set your desired default value here
    const sortedResponse = {};
    Object.keys(p_data).forEach((rsuKey) => {
      const sortedRSUData = p_data[rsuKey].sort((a, b) => {
        const channelNameA = a.channels[0].name;
        const channelNameB = b.channels[0].name;

        const indexA = sortOrder.indexOf(channelNameA);
        const indexB = sortOrder.indexOf(channelNameB);

        // Assign a high index if channel name not found in sortOrder
        const adjustedIndexA = indexA === -1 ? Infinity : indexA;
        const adjustedIndexB = indexB === -1 ? Infinity : indexB;

        return adjustedIndexA - adjustedIndexB;
      });

      const existingChannels = sortedRSUData.map((data) => data.channels[0].name);

      const existingLocCode = sortedRSUData.find((data) => data.station && data.station.loc_code)?.station.loc_code;

      const timestamps = sortedRSUData.map((obj) => obj.ts);

      const latestTimestamp = Math.max(...timestamps);
      const existingTs = latestTimestamp;

      const existingTemp = sortedRSUData[0].temperature;

      const exitinghum = sortedRSUData[0].humidity;

      //  cartlist[rsuId][0].station.loc_code
      const missingChannels = sortOrder.filter((channelName) => !existingChannels.includes(channelName));

      if (missingChannels.length > 0) {
        missingChannels.forEach((channelName) => {
          const matchingResponseData = p_data[rsuKey].find((data) => data.channels[0].name === channelName);

          if (matchingResponseData) {
            sortedRSUData.push(matchingResponseData);
          } else {
            const dummyChannel = {
              ts: existingTs,
              peak: 0,
              cfg_id: '',
              rms: 0,
              ttl: 0,
              humidity: exitinghum,
              aws_ts: 0,
              station_code: '',
              temperature: existingTemp,
              rsu_id: rsuKey,
              channel: 0,
              station: {
                name: '',
                code: '',
                loc_code: existingLocCode
              },
              channels: [
                {
                  zero_offset: 0,
                  unit: 'na',
                  minfv: 0,
                  name: channelName,
                  fault: 0,
                  maxfv: 0,
                  meas_type: 0,
                  divider_ratio: 0,
                  id: 0,
                  calibration: 0,
                  value: [defaultValue, defaultValue, defaultValue]
                }
              ],
              gears: [
                {
                  gearName: 'na',
                  channel: 0,
                  gearType: 4,
                  gearGroup_name: 'na'
                }
              ]
            };

            sortedRSUData.push(dummyChannel);
          }
        });
      }

      const updatedSortedRSUData = sortedRSUData.sort((a, b) => {
        const channelNameA = a.channels[0].name;
        const channelNameB = b.channels[0].name;

        const indexA = sortOrder.indexOf(channelNameA);
        const indexB = sortOrder.indexOf(channelNameB);

        // Assign a high index if channel name not found in sortOrder
        const adjustedIndexA = indexA === -1 ? Infinity : indexA;
        const adjustedIndexB = indexB === -1 ? Infinity : indexB;

        return adjustedIndexA - adjustedIndexB;
      });

      sortedResponse[rsuKey] = updatedSortedRSUData;
    });
    
    const finalsortedResponse = sortRSUByLatestTS(sortedResponse);
  
    setCartData(Object.fromEntries(finalsortedResponse));

   
      console.log(JSON.stringify(sortedResponse));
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
    }, 50000); // call every 50 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function sortRSUByLatestTS(data) {
    // Get the keys (RSU IDs) from the data object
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
      const latestTsA = Math.max(...rsuA.map((obj) => obj.ts));
      const latestTsB = Math.max(...rsuB.map((obj) => obj.ts));

      // Sort in descending order (latest ts comes first)
      return latestTsB - latestTsA;
    });

    const sortedResult = new Map();
    for (const key of sortedKeys) {
      sortedResult.set(key, data[key]);
    }

    return sortedResult;
  }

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
            <div
              style={{
                display: 'flex',
                margin: '5px',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%'
              }}
            >
              <Typography style={{ marginLeft: '15px', marginRight: '-15px' }} variant="h3">
                Axle Counter
              </Typography>
              <div style={{ textAlign: 'center', flex: '1' }}>
                <Typography variant="h3">Dashboard</Typography>
              </div>
            </div>
            {/* <TableCell>{`${item.humidity.toFixed(2)}%`}</TableCell>
                        <TableCell>{`${item.temperature.toFixed(2)}°C`}</TableCell> */}
          </div>
          <Paper variant="outlined">
            <Grid container spacing={3} lg={12}>
              {Object.keys(cartlist).map((rsuId) => {
                //   combinedDataArray = ["Unit 1 - Input Voltage", "Unit 1 - Input Current", "Unit 2 - Input Voltage", "Unit 2 - Input Current", "VPR Voltage", "VPR Current"];
                return (
                  <Grid item key={rsuId} xs={12} sm={6} md={4} lg={4}>
                    <Card style={{ width: '100%', marginTop: '10px', minHeight: '550px', marginLeft: '10px' }} elevation={15}>
                      <CardContent>
                        {/* <div> style={{ backgroundColor: "#B9B9B9" }} */}
                        <div>
                          <div style={{ backgroundColor: '#B9B9B9', borderRadius: '8px 8px 0px 0px' }}>
                            {cartlist[rsuId].length > 0 && (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginLeft: '10px',
                                    marginRight: '10px',
                                    marginTop: '10px'
                                  }}
                                >
                                  <Typography variant="h6" style={{ fontWeight: 'bold' }}>
                                    {/* {cartlist[rsuId][0].rsu_id} */}
                                    {cartlist[rsuId][0].station.loc_code.replace(/HASSDAC /g, '')}
                                  </Typography>

                                  <Typography variant="h6">
                                    <WatchLaterIcon sx={{ fontSize: 'medium', marginBottom: '-2px' }} />{' '}
                                    {new Date(cartlist[rsuId][0].ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                                  </Typography>
                                </div>
                                <div style={{ display: 'flex', marginLeft: '10px', marginRight: '10px', justifyContent: 'space-between' }}>
                                  <Typography variant="h6">
                                    <WaterIcon sx={{ marginBottom: '5px', color: 'blue' }} />
                                    {`${cartlist[rsuId][0].humidity.toFixed(2)}%`}
                                  </Typography>
                                  <Typography variant="h6">
                                    <DeviceThermostatIcon sx={{ marginBottom: '5px', color: '#F94A45' }} />
                                    {`${cartlist[rsuId][0].temperature.toFixed(2)}°C`}
                                  </Typography>
                                </div>
                              </>
                            )}
                          </div>

                          <TableContainer component={Paper}>
                            <StyledTable size="small">
                              <TableHead style={{ backgroundColor: '#DFDFDF' }}>
                                <TableRow>
                                  {/* <TableCell style={{ color: '#000000' }}>&nbsp;</TableCell> */}
                                  <TableCell style={{ color: '#000000' }}>Parameter</TableCell>
                                  <TableCell style={{ color: '#000000' }}>Set Val</TableCell>
                                  <TableCell style={{ color: '#000000' }}>Range</TableCell>
                                  <TableCell style={{ color: '#000000' }}>Action</TableCell>
                                  {/* <TableCell style={{ color: '#000000' }}>Th Min</TableCell>
                                <TableCell style={{ color: '#000000' }}>Th Max</TableCell> */}
                                </TableRow>
                              </TableHead>

                              <TableBody>
                                {cartlist[rsuId]
                                  .filter((item) =>
                                    item.channels.some(
                                      (channel) =>
                                        channel.name.toLowerCase().includes('vpr current') ||
                                        channel.name.toLowerCase().includes('vpr voltage')
                                    )
                                  )
                                  .map((item, index) => {
                                    const minfv = Math.min(...item.channels.map((channel) => channel.minfv));
                                    const maxfv = Math.min(...item.channels.map((channel) => channel.maxfv));

                                    //let freeParm=combinedDataArray;
                                    return (
                                      <TableRow key={index} style={{ height: '70px' }}>
                                        <StyledTableCell>
                                          {item.channels.map((channel, channelIndex) => {
                                            combinedDataArray = combinedDataArray.filter((item) => item !== channel.name);

                                            return (
                                              <React.Fragment key={channelIndex}>
                                                <span style={{ display: 'inline' }}>{channel.name}</span>
                                              </React.Fragment>
                                            );
                                          })}
                                        </StyledTableCell>

                                        <StyledTableCell>
                                          {item.gears.map((gear) => {
                                            if (gear.gearName.toLowerCase() === 'current') {
                                              const channel = item.channels.find((channel) => channel.id === gear.channel);
                                              if (channel && channel.unit.toLowerCase() === 'ma') {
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
                                            } else if (gear.gearName.toLowerCase() === 'na') {
                                              return '--';
                                            }
                                            return null; // Handle the case when neither current nor voltage gear is found
                                          })}
                                        </StyledTableCell>

                                        <StyledTableCell>
                                          {item.gears.map((gear) => {
                                            if (gear.gearName.toLowerCase() === 'current') {
                                              const channel = item.channels.find((channel) => channel.id === gear.channel);
                                              if (channel && channel.unit.toLowerCase() === 'ma') {
                                                return `${(minfv * 1000).toFixed(2)} - ${(maxfv * 1000).toFixed(2)}`;
                                              } else {
                                                return `${(minfv * 1).toFixed(2)} - ${(maxfv * 1).toFixed(2)}`;
                                              }
                                            } else if (gear.gearName.toLowerCase() === 'voltage') {
                                              // const channel = item.channels.find((channel) => channel.id === gear.channel);
                                              return `${minfv} -  ${maxfv}`;
                                            } else {
                                              return '--';
                                            }
                                            // return null; // Handle the case when neither current nor voltage gear is found
                                          })}
                                        </StyledTableCell>

                                        {/* <TableCell>{minfv}-{maxfv}</TableCell> */}
                                        <TableCell>--</TableCell>
                                        {/* <TableCell>{maxfv}</TableCell> */}
                                      </TableRow>
                                    );
                                  })}
                              </TableBody>
                            </StyledTable>
                          </TableContainer>

                          <div
                            style={{
                              borderTop: '1px solid black', // Adjust the border color and thickness as needed
                              width: '100%', // Adjust the height of the vertical line as needed
                              marginTop: '20px', // Adjust the margin as needed
                              marginBottom: '20px'
                            }}
                          ></div>

                          <TableContainer component={Paper}>
                            <Table size="small">
                              {/* old table body */}
                              <TableBody>
                                {cartlist[rsuId]
                                  .filter((item) =>
                                    item.channels.some(
                                      (channel) =>
                                        channel.name.toLowerCase().includes('unit 1 - input current') ||
                                        channel.name.toLowerCase().includes('unit 1 - input voltage')
                                    )
                                  )

                                  .map((item, index) => {
                                    const minfv = Math.min(...item.channels.map((channel) => channel.minfv));
                                    const maxfv = Math.min(...item.channels.map((channel) => channel.maxfv));
                                    //let freeParm=combinedDataArray;
                                    return (
                                      <TableRow key={index} style={{ height: '70px' }}>
                                        <TableCell>
                                          {item.channels.map((channel, channelIndex) => {
                                            combinedDataArray = combinedDataArray.filter((item) => item !== channel.name);

                                            return <React.Fragment key={channelIndex}>{channel.name}</React.Fragment>;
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
                                            } else if (gear.gearName.toLowerCase() === 'na') {
                                              return '--';
                                            }
                                            return null; // Handle the case when neither current nor voltage gear is found
                                          })}
                                        </TableCell>

                                        <TableCell>
                                          {item.gears.map((gear) => {
                                            if (gear.gearName.toLowerCase() === 'current') {
                                              const channel = item.channels.find((channel) => channel.id === gear.channel);
                                              if (channel && channel.unit === 'mA') {
                                                return `${(minfv * 1000).toFixed(2)} - ${(maxfv * 1000).toFixed(2)}`;
                                              } else {
                                                return `${(minfv * 1).toFixed(2)} - ${(maxfv * 1).toFixed(2)}`;
                                              }
                                            } else if (gear.gearName.toLowerCase() === 'voltage') {
                                              // const channel = item.channels.find((channel) => channel.id === gear.channel);
                                              return `${minfv} -  ${maxfv}`;
                                            } else {
                                              return '--';
                                            }
                                            // return null; // Handle the case when neither current nor voltage gear is found
                                          })}
                                        </TableCell>

                                        {/* <TableCell>{minfv}-{maxfv}</TableCell> */}
                                        <TableCell>--</TableCell>
                                        {/* <TableCell>{maxfv}</TableCell> */}
                                      </TableRow>
                                    );
                                  })}
                              </TableBody>
                            </Table>
                          </TableContainer>

                          <div
                            style={{
                              borderTop: '1px solid black', // Adjust the border color and thickness as needed
                              width: '100%', // Adjust the height of the vertical line as needed
                              marginTop: '20px', // Adjust the margin as needed
                              marginBottom: '20px'
                            }}
                          ></div>

                          <TableContainer component={Paper}>
                            <Table size="small">
                              {/* old table body */}
                              <TableBody>
                                {cartlist[rsuId]
                                  .filter((item) =>
                                    item.channels.some(
                                      (channel) =>
                                        channel.name.toLowerCase().includes('unit 2 - input current') ||
                                        channel.name.toLowerCase().includes('unit 2 - input voltage')
                                    )
                                  )

                                  .map((item, index) => {
                                    const minfv = Math.min(...item.channels.map((channel) => channel.minfv));
                                    const maxfv = Math.min(...item.channels.map((channel) => channel.maxfv));
                                    //let freeParm=combinedDataArray;
                                    return (
                                      <TableRow key={index} style={{ height: '70px' }}>
                                        <TableCell>
                                          {item.channels.map((channel, channelIndex) => {
                                            combinedDataArray = combinedDataArray.filter((item) => item !== channel.name);

                                            return <React.Fragment key={channelIndex}>{channel.name}</React.Fragment>;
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
                                            } else if (gear.gearName.toLowerCase() === 'na') {
                                              return '--';
                                            }
                                            return null; // Handle the case when neither current nor voltage gear is found
                                          })}
                                        </TableCell>

                                        <TableCell>
                                          {item.gears.map((gear) => {
                                            if (gear.gearName.toLowerCase() === 'current') {
                                              const channel = item.channels.find((channel) => channel.id === gear.channel);
                                              if (channel && channel.unit === 'mA') {
                                                return `${(minfv * 1000).toFixed(2)} - ${(maxfv * 1000).toFixed(2)}`;
                                              } else {
                                                return `${(minfv * 1).toFixed(2)} - ${(maxfv * 1).toFixed(2)}`;
                                              }
                                            } else if (gear.gearName.toLowerCase() === 'voltage') {
                                              // const channel = item.channels.find((channel) => channel.id === gear.channel);
                                              return `${minfv} -  ${maxfv}`;
                                            } else {
                                              return '--';
                                            }
                                            // return null; // Handle the case when neither current nor voltage gear is found
                                          })}
                                        </TableCell>

                                        {/* <TableCell>{minfv}-{maxfv}</TableCell> */}
                                        <TableCell>--</TableCell>
                                        {/* <TableCell>{maxfv}</TableCell> */}
                                      </TableRow>
                                    );
                                  })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </div>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Paper>
        </Box>
      )}
    </>
  );
};

export default WidgetStatistics;
