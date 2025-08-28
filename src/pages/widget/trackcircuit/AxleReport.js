import {
  IconButton,
  Tooltip,
  Card,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField
} from '@mui/material';

import React, { useContext, useEffect, useRef, useState } from 'react';
import { getRsuconfig, getRsuid, getSingleRSUData } from '_api/rsuAPI';

import AWSCognitoContext from 'contexts/AWSCognitoContext';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'; // Replace 'date-fns' with your preferred date library
import { TableChart as ExcelIcon } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Paper from '@mui/material/Paper';

const AxleReport = () => {
  const [responseData, setResponseData] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { userName } = useContext(AWSCognitoContext);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  useEffect(() => {
    fetchRSU();
    const intervalId = setInterval(() => {
      fetchRSU();
    }, 10000); // call every 5 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchRSU = async () => {
    fetchData();
  };

  const fetchData = async () => {
    // console.log(JSON.stringify(rsuresponseData));
    const currentDate = new Date();

    // Get the start datetime for today
    //const todayStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());

    // Get the end datetime for today
    const todayEnd = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 1);

    // Get the start datetime in epoch format
    const startDatetimeEpoch = 1684540800000;

    // Get the end datetime in epoch format
    const endDatetimeEpoch = Math.floor(todayEnd.getTime());
    const payload = JSON.stringify({
      rsu_by_uname: { rsu_uname: `${userName}_ROK` }
    });

    const responseRSU = await getRsuid(payload);
    const rsuIds = responseRSU[0].rsu_id.split(',');
    const response = [];
    const response1 = [];
    for (const rsuId of rsuIds) {
      // console.log(rsuId);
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
        direct: {
          ts_start: startDatetimeEpoch,
          ts_end: endDatetimeEpoch,
          limit: 1,
          rsu_id: rsuId,
          sort_order: false
        }
      });
      try {
        const responseSData = await getSingleRSUData(payload1);
        response1.push(responseSData);
      } catch (error) {
        console.error('Error retrieving RSU config:', error);
      }
    }

    const responseData = Object.values(response);
    const responseData1 = Object.values(response1);
    // console.log(JSON.stringify('responseData' + responseData));
    response1.splice(0, response1.length);
    // console.log('responseData1' + JSON.stringify(responseData1));
    setResponseData(responseData);
    setResponseData1(responseData1);
    // console.log(responseData);
  };

  //const processedData = [];
  const combineResponses = () => {
    if (Array.isArray(responseData)) {
      //  let counter = 0; // Counter variable to keep track of the index

      const combinedData = [];
      responseData1.forEach((item0) => {
        //const processedItem = item0[index];
        //processedData.push(processedItem);
        //console.log('matchingItem Response 911-' + JSON.stringify(processedData));
        item0.forEach((item) => {
          let array = [];
          for (const item1 of responseData) {
            for (const key in item1) {
              if (key === item.cfg_id) {
                array.push(item1[key]);
                //  console.log('matchingItem Response ' + JSON.stringify(array));
                const matchingItem = array.find((data) => data.cfg_id === item.cfg_id && data.channel === item.id);
                //  console.log('matchingItem Response ' + JSON.stringify(item.channel));
                const matchingChannels = combineChannels(array, item.cfg_id, item.channel);
                const combineGear = combineGears(array, item.cfg_id, item.channel);
                if (matchingItem) {
                  // console.log('Final Response1 ' + JSON.stringify(matchingItem.station));
                  combinedData.push({ ...item, station: matchingItem.station, channels: matchingChannels, gears: combineGear });
                }

                break;
              }
            }
          }
        });
      });
      responseData1.splice(0, responseData1.length);
      //    console.log('Final Response ' + JSON.stringify(combinedData));
      console.log('responseData' + JSON.stringify(combinedData));
      setCombinedData(combinedData);
    }
  };
  const combineGears = (responseData, cfgId, channelId) => {
    const configurations = [];
    const matchingItem = responseData.find((data) => data.cfg_id === cfgId);

    if (matchingItem) {
      for (const gear of matchingItem.gears) {
        //const matchingChannel = gear.channels.find((channel) => channel === channelId);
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
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  useEffect(() => {
    // other code
    // fetchData();
    combineResponses();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseData1, responseData]);

  const tableRef = useRef(null);
  const handleExportToExcel = () => {
    const table = tableRef.current;

    if (!table) {
      return;
    }

    const worksheet = XLSXUtils.table_to_sheet(table);
    const workbook = XLSXUtils.book_new();
    XLSXUtils.book_append_sheet(workbook, worksheet, 'Data');
    writeExcelFile(workbook, 'Report.xlsx');
  };

  //const today = new Date();
  //const maxDateTime = format(today, "dd/MM/yyyy'T'HH:mm:ss");
  return (
    //  <MainCard title="Report">
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Grid container direction="column" minHeight="100vh">
        <Grid item lg={12} md={12} sm={12} xs={12} flexGrow={1}>
          <Card sx={{ px: 3, py: 2, mb: 3 }} style={{ border: '1px solid gray', marginTop: '10px', marginBottom: '35px' }}>
            <Card sx={{ px: 3, py: 2, mb: 3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <Tooltip title="Export to Excel">
                    <IconButton onClick={handleExportToExcel}>
                      <ExcelIcon />
                    </IconButton>
                  </Tooltip>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                  <TextField
                    label="Search"
                    variant="outlined"
                    value={searchTerm}
                    onChange={handleSearch}
                    style={{ marginBottom: '10px' }}
                  />
                </div>
              </div>
              <TableContainer component={Paper} sx={{ height: '400px', overflow: 'auto' }}>
                <Table ref={tableRef} sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell align="center">Sensor Type</TableCell>
                      {/*  <TableCell align="center">Gear Channel</TableCell>
                        <TableCell align="center">Gear Type</TableCell> */}
                      {/* <TableCell align="center">Gear Group Name</TableCell> */}

                      {/* <TableCell align="center">Station Name</TableCell> */}
                      <TableCell align="center">Station Code</TableCell>
                      <TableCell align="center">Name</TableCell>

                      <TableCell align="center">Location</TableCell>

                      {/* <TableCell align="center">ts_map</TableCell> */}
                      <TableCell align="center">peak</TableCell>
                      {/* <TableCell align="center">cfg_id</TableCell> */}
                      <TableCell align="center">rms</TableCell>
                      <TableCell align="center">relay status</TableCell>
                      <TableCell align="center">Unit</TableCell>
                      {/* <TableCell align="center">ttl</TableCell> */}
                      <TableCell align="center">humidity</TableCell>
                      {/* <TableCell align="center">aws_ts</TableCell> */}
                      {/* <TableCell align="center">station_code</TableCell> */}
                      <TableCell align="center">temperature</TableCell>
                      {/* <TableCell align="center">rsu_id</TableCell>
             <TableCell align="center">channel</TableCell>

              <TableCell align="center">Id</TableCell> */}
                      {/* <TableCell align="center">Calibration</TableCell>
              <TableCell align="center">Divider_Ratio</TableCell> */}
                      {/* <TableCell align="center">Maxfv</TableCell> */}
                      {/* <TableCell align="center">Meas_type</TableCell> */}
                      {/* <TableCell align="center">Minfv</TableCell> */}

                      {/* <TableCell align="center">Zero_offset</TableCell> */}
                      <TableCell align="center">Update On</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {combinedData &&
                      combinedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => {
                        const filteredGears = item.gears.filter(
                          (gear) =>
                            gear.gearType === 0 || gear.gearType === 1 || gear.gearType === 3 || gear.gearType === 4 || gear.gearType === 5
                        );
                        if (filteredGears.length === 0) {
                          return null; // Skip rendering if there are no gears with gearType === 3
                        }
                        return (
                          <TableRow key={index}>
                            {filteredGears.map((gear, gearIndex) => (
                              <React.Fragment key={gearIndex}>
                                <TableCell align="center">{gear.gearName || 'N/A'}</TableCell>
                                {/* <TableCell align="center">{gear.channel || 'N/A'}</TableCell> */}
                                {/* <TableCell align="center">{gear.gearType || 'N/A'}</TableCell> */}
                                {/* <TableCell align="center">{gear.gearGroup_name || 'N/A'}</TableCell> */}
                              </React.Fragment>
                            ))}
                            {/* <TableCell align="center">{item.station && item.station.name}</TableCell> */}
                            <TableCell align="center">{item.station && item.station.code}</TableCell>
                            {item.channels.map((channel, channelIndex) => (
                              <React.Fragment key={channelIndex}>
                                <TableCell align="center">{channel.name}</TableCell>
                              </React.Fragment>
                            ))}
                            <TableCell align="center">{item.station && item.station.loc_code}</TableCell>

                            <TableCell align="center">
                              {item.gears.map((gear) => {
                                if (
                                  gear.gearName.toLowerCase() === '24vdc' ||
                                  gear.gearName.toLowerCase() === '100ma' ||
                                  gear.gearName.toLowerCase() === 'current' ||
                                  gear.gearName.toLowerCase() === 'voltage'
                                ) {
                                  const channel = item.channels.find((channel) => channel.id === gear.channel);
                                  if (channel && channel.unit === 'mA') {
                                    return (item.peak * 1000).toFixed(2);
                                  } else {
                                    return (item.peak * 1).toFixed(2);
                                  }
                                } else {
                                  return '-';
                                }
                              })}
                            </TableCell>

                            <TableCell align="center">
                              {item.gears.map((gear) => {
                                if (
                                  gear.gearName.toLowerCase() === '24vdc' ||
                                  gear.gearName.toLowerCase() === '100ma' ||
                                  gear.gearName.toLowerCase() === 'current' ||
                                  gear.gearName.toLowerCase() === 'voltage'
                                ) {
                                  const channel = item.channels.find((channel) => channel.id === gear.channel);
                                  if (channel && channel.unit === 'mA') {
                                    return (item.rms * 1000).toFixed(2);
                                  } else {
                                    return (item.rms * 1).toFixed(2);
                                  }
                                } else {
                                  return '-';
                                }
                              })}
                            </TableCell>

                            <TableCell align="center">
                              {item.gears.map((gear) => {
                                if (gear.gearName.toLowerCase() === 'digital') {
                                  if (item.logic === 1) {
                                    return 'Idle Mode';
                                  } else {
                                    return 'Counting Mode';
                                  }
                                } else {
                                  return '-';
                                }
                              })}
                            </TableCell>

                            {item.channels.map((channel, channelIndex) => (
                              <React.Fragment key={channelIndex}>
                                <TableCell align="center">{channel.unit}</TableCell>
                                {/* <TableCell align="center">{channel.zero_offset}</TableCell> */}
                              </React.Fragment>
                            ))}
                            {/* <TableCell align="center">{item.rms}</TableCell> */}
                            <TableCell align="center">{item.humidity}</TableCell>
                            {/* <TableCell align="center">{item.station_code}</TableCell> */}
                            <TableCell align="center">{item.temperature}</TableCell>
                            {/* <TableCell align="center">{item.rsu_id}</TableCell>
                    <TableCell align="center">{item.channel}</TableCell> */}
                            {item.channels.map((channel, channelIndex) => (
                              <React.Fragment key={channelIndex}>
                                {/* <TableCell align="center">{channel.id}</TableCell>
                        <TableCell align="center">{channel.calibration}</TableCell>
                        <TableCell align="center">{channel.divider_ratio}</TableCell> */}
                                {/* <TableCell align="center">{channel.maxfv}</TableCell> */}
                                {/* <TableCell align="center">{channel.meas_type}</TableCell> */}
                                {/* <TableCell align="center">{channel.minfv}</TableCell> */}
                                {/* <TableCell align="center">{channel.name}</TableCell> */}
                                {/* <TableCell align="center">{channel.unit}</TableCell> */}
                                {/* <TableCell align="center">{channel.zero_offset}</TableCell> */}
                              </React.Fragment>
                            ))}
                            <TableCell align="center">
                              {new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>

                {/* </Grid>
        <Grid item lg={12} md={12} sm={12} xs={12}> */}
                <TablePagination
                  rowsPerPageOptions={[10, 25, 50]}
                  component="div"
                  count={combinedData.length} // Total number of rows
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  style={{ position: 'sticky', bottom: 0, background: 'white' }}
                />
              </TableContainer>
            </Card>
          </Card>
        </Grid>
      </Grid>
    </LocalizationProvider>
    //  </MainCard>
  );
};

export default AxleReport;
