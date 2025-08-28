import {
  Box,
  Button,
  Card,
  FormHelperText,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import { CloseFullscreen, TableChart as ExcelIcon } from '@mui/icons-material';
import React, { useEffect, useRef, useState } from 'react';
import { utils as XLSXUtils, writeFile as writeExcelFile } from 'xlsx';
import { getReportRSUData, getRsuconfig, getRsuid, getRsureportconfig } from '_api/rsuAPI';

import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'; // Replace 'date-fns' with your preferred date library
import Alert from '@mui/material/Alert';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CircularProgress from '@mui/material/CircularProgress';
import ClearIcon from '@mui/icons-material/Clear';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Paper from '@mui/material/Paper';
import axios from 'utils/axios';
import { styled } from '@mui/material/styles';
import { tableCellClasses } from '@mui/material/TableCell';

const FormComponent = () => {
  // const zoneArray = getZoneinfo().split(',');
  const userdata1 = JSON.parse(localStorage.getItem('user'))
  // console.log('userdata1',userdata1.stationCode[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [zoneinfoArray, setZoneinfoArray] = useState([]); // Initialize the state with an empty array
  const [selectstation, setSelectStation] = useState(userdata1.station[0]);
  const [selectedRSU, setSelectedRSU] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [rsuresponseData, setRSUResponseData] = useState([]);
  // const [responseData, setResponseData] = useState([]);
  //const [combinedData, setCombinedData] = useState([]);
  // const [responseData1, setResponseData1] = useState([]);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [endcalendarOpen, setEndCalendarOpen] = useState(false);
  const [error, setError] = useState('');
  // const { userName } = "rahul.sharma";
  const [Locationid, setLocationid] = useState([])
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [filteredData, setFilteredData] = useState([]);

  const [selectGearType, setselectGearType] = useState([]);

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
      position: 'sticky',
      top: 0, // Adjust this value according to your needs
      zIndex: 1, // Ensures the header stays above the table body
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 18,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0,
    },
  }));

  const handleGearTypeChange = (event) => {

    setselectGearType(event.target.value);
    fetchRSU(selectstation, event.target.value);
    setFilteredData([]);

    //    setRSUResponseData([])

  };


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
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const handleStationChange = (eventOrStation) => {
    let selectedStation;

    if (typeof eventOrStation === 'string') {
      // If a string is passed, assume it's the selected station
      selectedStation = eventOrStation;
    } else {
      // Otherwise, assume it's an event object
      selectedStation = eventOrStation.target.value;
    }

    setSelectStation(selectedStation);
    // fetchRSU(selectedStation);
    setSelectedRSU('');
  };

  const handleStartDateChange = (date) => {
    setStartDate(date);
    setError('');
  };

  const handleEndDateChange = (date) => {
    if (startDate && date < startDate) {
      setError('End date cannot be before the start date');
    } else {
      setEndDate(date);
      setError('');
    }
  };
  const handleOpenCalendar = () => {
    setCalendarOpen(true);
  };
  const handleEndOpenCalendar = () => {
    setEndCalendarOpen(true);
  };
  const handleClearStartDate = () => {
    setStartDate(null);
  };
  const handleClearEndDate = () => {
    setEndDate(null);
  };

  const selectedRSUId = selectedRSU;
  const selectedStartDate = startDate;
  const selectedEndDate = endDate;

  const fetchRSU = async (stationTest, gearType) => {
    try {

      const response = await axios.post('devconfig/locations', [gearType])

      console.log('report', response)
      setLocationid(response.data);
    }
    catch (err) {
      console.log(err)
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectGearType) {
      setError(true);
      return <Alert severity="error">Gear Type not selected</Alert>;
    }

    setIsLoading(true);
    try {
      const currentDate = new Date();
      const todayStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
      const todayEnd = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 1);

      const startDatetimeEpoch = selectedStartDate
        ? Math.floor(new Date(selectedStartDate).getTime())
        : Math.floor(todayStart.getTime());
      const endDatetimeEpoch = selectedEndDate
        ? Math.floor(new Date(selectedEndDate).getTime())
        : Math.floor(todayEnd.getTime());

      let payload;
      if (selectedRSU) {
        payload = JSON.stringify({ rsuid: selectedRSU });
      } else {
        payload = JSON.stringify({ rsuid: Locationid.map((location) => location["rsuId"]) });
      }

      // ---- API calls ----
      const response = await getRsureportconfig(payload);   // configs
      const response1 = await getReportRSUData(
        JSON.stringify({
          stationCode: selectstation,
          gearType: selectGearType,
          startTime: startDatetimeEpoch,
          endTime: endDatetimeEpoch,
          limit: 1500,
          rsuId: selectedRSU,
        })
      ); // reports

      // ---- unwrap properly ----
      const responseData = Object.values(response || {});
      const responseData1 = response1 && response1.length > 0
        ? Object.values(response1[0]) // take the single big object
        : [];

      console.log("Configs:", responseData);
      console.log("Reports:", responseData1);

      const finalFilter = combineResponses(responseData, responseData1);

      const filteredData = finalFilter.filter((data) => {
        const matchesSearch = Object.values(data).some((value) =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        );

        // Only apply logic/channel filter if present
        if ("logic" in data && "channel" in data) {
          return matchesSearch && data.logic !== 0 && data.logic !== 1 && data.channel <= 500;
        }

        return matchesSearch;
      });


      setFilteredData(filteredData);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Error submitting form:", error);
    }
  };



  const combineResponses = (responseData, responseData1) => {
    const combinedData = [];

    if (Array.isArray(responseData)) {
      responseData1.forEach((item) => {
        // here `item` is a report object like { ts, rsu_id, temperature, ... }
        const matchingItem = responseData.find((data) => data.rsu_id === item.rsu_id);

        if (matchingItem) {
          combinedData.push({
            ...item,
            station: matchingItem.station,
            channels: matchingItem.channels || [],
            gears: matchingItem.gears || [],
          });
        }
      });

      console.log("Final Response", combinedData);
    }

    return combinedData;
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


  useEffect(() => {

    // Convert zoneinfo to an array
    const userinfo = JSON.parse(localStorage.getItem('user'));
    // console.log('userinfo', userinfo.stationCode)
    if (userinfo.station)
      setZoneinfoArray(userinfo.station);

    //  setZoneinfoArray(userinfo.stationCode)
    //  Object.values(userinfo).forEach(value => {
    // });
    //  console.log('zoneinfoArray',zoneArray);
    // setZoneinfoArray(zoneArray);
    // Set the default selected value
    // if (zoneArray.length > 0) {
    //   setSelectStation(zoneArray[0]);
    //   handleStationChange(zoneArray[0]); // Call the function here
    //   // fetchRSU();
    // }
  }, []);

  // useEffect(() => {

  //   // if (responseData1.length > 0 && responseData.length > 0) {
  //     combineResponses();
  //   // }
  // }, [responseData1, responseData]);
  return (
    //  <MainCard title="Report">
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Grid container direction="column" minHeight="100vh">
        <Grid item lg={12} md={12} sm={12} xs={12} flexGrow={1}>
          <Card sx={{ px: 3, py: 2, mb: 3 }} style={{ border: '1px solid gray', marginTop: '10px', marginBottom: '35px' }}>
            <Card sx={{ px: 3, py: 2, mb: 3 }}>
              {/* <Typography style={{ fontSize: '20px', fontWeight: 'bold' }}>Report</Typography> */}
              <Box width="100%" overflow="auto" component="form" onSubmit={handleSubmit}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography>Station:</Typography>
                    <Select
                      style={{ width: '150px' }}
                      variant="outlined"
                      value={selectstation}
                      onChange={handleStationChange}
                      label="Select Station"
                    >
                      {zoneinfoArray.map((item) => (
                        <MenuItem key={item} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>



                  <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
                    <Typography>Gear Type:</Typography>
                    <Select
                      style={{ width: '150px' }}
                      variant="outlined"
                      value={selectGearType}
                      onChange={handleGearTypeChange}
                      label="Select Station"
                    >
                      {/* {zoneinfoArray.map((item) => ( */}
                      <MenuItem value={0}>
                        Point Machine
                      </MenuItem>
                      <MenuItem value={1}>
                        Track Circuit
                      </MenuItem>

                      <MenuItem value={3}>
                        LED Signal
                      </MenuItem>


                      <MenuItem value={4}>
                        Axle Counter
                      </MenuItem>

                      <MenuItem value={5}>
                        LC Gate
                      </MenuItem>

                      {/* ))} */}
                    </Select>
                  </Box>





                  <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
                    <Typography>Location ID:</Typography>
                    <Select
                      value={selectedRSU}
                      onChange={(e) => setSelectedRSU(e.target.value)}
                      variant="outlined"
                      style={{ width: '150px' }}
                      label="Select RSU"
                      error={error && !selectedRSU}
                      helperText={error && !selectedRSU ? 'Please select an RSU ID' : ''}
                    >
                      <MenuItem value="">
                        --Select--
                      </MenuItem>

                      {Locationid.map((item) => (
                        <MenuItem key={item.rsuId} value={item.rsuId}>

                          {item.locationCode}
                        </MenuItem>
                      ))}

                    </Select>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
                    <Typography>Start Date:</Typography>

                    <DateTimePicker

                      value={startDate}
                      onChange={handleStartDateChange}
                      open={calendarOpen}
                      onOpen={() => setCalendarOpen(true)}
                      onClose={() => setCalendarOpen(false)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder="Date & Time Picker"
                          InputProps={{
                            endAdornment: (
                              <>
                                <IconButton size="small" onClick={handleOpenCalendar}>
                                  <CalendarTodayIcon />
                                </IconButton>
                                <IconButton size="small" onClick={handleClearStartDate}>
                                  <ClearIcon />
                                </IconButton>
                              </>
                            )
                          }}
                          inputProps={{
                            ...params.inputProps,
                            placeholder: 'Select Start Date & Time'
                          }}
                        />
                      )}
                      clearable
                      clearText="Clear"
                      inputFormat="dd/MM/yyyy HH:mm:ss"
                      maxDateTime={new Date()}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
                    <Typography>End Date:</Typography>
                    <DateTimePicker
                      value={endDate}
                      onChange={handleEndDateChange}
                      open={endcalendarOpen}
                      onOpen={() => setEndCalendarOpen(true)}
                      onClose={() => setEndCalendarOpen(false)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder="Date & Time Picker"
                          InputProps={{
                            endAdornment: (
                              <>
                                <IconButton size="small" onClick={handleEndOpenCalendar}>
                                  <CalendarTodayIcon />
                                </IconButton>
                                {/* <IconButton size="small" onClick={handleClearEndDate}>
                              <ClearIcon />
                            </IconButton> */}
                                {endDate && (
                                  <IconButton size="small" onClick={handleClearEndDate}>
                                    <ClearIcon />
                                  </IconButton>
                                )}
                              </>
                            )
                          }}
                          inputProps={{
                            ...params.inputProps,
                            placeholder: 'Select End Date & Time'
                          }}
                        />
                      )}
                      clearable
                      clearText="Clear"
                      inputFormat="dd/MM/yyyy HH:mm:ss"
                      maxDateTime={new Date()} // Set maximum date to today
                      minDateTime={startDate} // Set minimum date to the selected start date
                    />
                  </Box>
                </Box>
                {error && <FormHelperText error>{error}</FormHelperText>}
                <Box display="flex" justifyContent="flex-end">
                  <Button variant="contained" type="submit" disabled={isLoading}>
                    Submit
                  </Button>
                </Box>
              </Box>
              {/* </Card> */}
            </Card>

            {isLoading ? (
              // Render loading GIF or spinner here
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
              </div>
            ) : (
              <>
                {/* Use if-else structure to handle different gear types */}
                {selectGearType === 3 ? (

                  // If selectGearType is 3, render the content for gear type 3
                  <Card sx={{ mb: 3, }}>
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


                    <TableContainer component={Paper} sx={{ height: '600px', overflow: 'auto' }}>
                      <Table ref={tableRef} sx={{ minWidth: 650 }} aria-label="simple table">
                        <TableHead>
                          <TableRow>
                            <StyledTableCell align="center">S.No</StyledTableCell>
                            <StyledTableCell align="center">Location</StyledTableCell>
                            <StyledTableCell align="center">RGE Voltage</StyledTableCell>
                            <StyledTableCell align="center">RGE Current</StyledTableCell>
                            <StyledTableCell align="center">HGE Voltage</StyledTableCell>
                            <StyledTableCell align="center">HGE Current</StyledTableCell>
                            <StyledTableCell align="center">DGE Voltage</StyledTableCell>
                            <StyledTableCell align="center">DGE Current</StyledTableCell>
                            <StyledTableCell align="center">HHGE Voltage</StyledTableCell>
                            <StyledTableCell align="center">HHGE Current</StyledTableCell>
                            <StyledTableCell align="center">HPR</StyledTableCell>
                            <StyledTableCell align="center">DPR</StyledTableCell>
                            <StyledTableCell align="center">HHPR</StyledTableCell>
                            <StyledTableCell align="center">Humidity</StyledTableCell>
                            <StyledTableCell align="center">Temperature</StyledTableCell>
                            <StyledTableCell align="center">Update On</StyledTableCell>
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {filteredData
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((item, index) => (
                              <StyledTableRow key={index}>
                                <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                                <TableCell align="center">{item.station?.loc_code || "-"}</TableCell>

                                <TableCell align="center">{item.rge_voltage || "-"}</TableCell>
                                <TableCell align="center">{item.rge_current || "-"}</TableCell>
                                <TableCell align="center">{item.hge_voltage || "-"}</TableCell>
                                <TableCell align="center">{item.hge_current || "-"}</TableCell>
                                <TableCell align="center">{item.dge_voltage || "-"}</TableCell>
                                <TableCell align="center">{item.dge_current || "-"}</TableCell>
                                <TableCell align="center">{item.hhge_voltage || "-"}</TableCell>
                                <TableCell align="center">{item.hhge_current || "-"}</TableCell>
                                <TableCell align="center">{item.hpr || "-"}</TableCell>
                                <TableCell align="center">{item.dpr || "-"}</TableCell>
                                <TableCell align="center">{item.hhpr || "-"}</TableCell>

                                <TableCell align="center">
                                  {item.humidity ? `${parseFloat(item.humidity).toFixed(2)}%` : "-"}
                                </TableCell>
                                <TableCell align="center">
                                  {item.temperature ? `${parseFloat(item.temperature).toFixed(2)}°C` : "-"}
                                </TableCell>
                                <TableCell align="center">
                                  {item.ts
                                    ? new Date(Number(item.ts)).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
                                    : "N/A"}
                                </TableCell>
                              </StyledTableRow>
                            ))}
                        </TableBody>
                      </Table>

                      <TablePagination
                        rowsPerPageOptions={[10, 25, 50]}
                        component="div"
                        count={filteredData.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        style={{ position: 'sticky', bottom: 0, background: 'white' }}
                      />
                    </TableContainer>



                  </Card>

                ) : selectGearType === 4 ? ( // If selectGearType is 3, render the following content
                  <Card sx={{ mb: 3 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      {/* ... (previous JSX code) */}
                    </div>

                    <TableContainer component={Paper} sx={{ height: '600px', overflow: 'auto' }}>
                      <Table ref={tableRef} sx={{ minWidth: 650 }} aria-label="gearType4 table">
                        <TableHead>
                          <TableRow>
                            <StyledTableCell align="center">S.No</StyledTableCell>
                            <StyledTableCell align="center">Location</StyledTableCell>
                            <StyledTableCell align="center">Unit 1 - Voltage</StyledTableCell>
                            <StyledTableCell align="center">Unit 1 - Current</StyledTableCell>
                            <StyledTableCell align="center">Unit 2 - Voltage</StyledTableCell>
                            <StyledTableCell align="center">Unit 2 - Current</StyledTableCell>
                            <StyledTableCell align="center">VPR Voltage</StyledTableCell>
                            <StyledTableCell align="center">VPR Current</StyledTableCell>
                            <StyledTableCell align="center">Humidity</StyledTableCell>
                            <StyledTableCell align="center">Temperature</StyledTableCell>
                            <StyledTableCell align="center">Update On</StyledTableCell>
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {filteredData
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((item, index) => (
                              <StyledTableRow key={index}>
                                <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                                <TableCell align="center">{item.station?.loc_code || "-"}</TableCell>

                                {/* Unit 1 - Voltage */}
                                <TableCell align="center">
                                  {item.unit1_voltage ? `${parseFloat(item.unit1_voltage).toFixed(2)} V` : "-"}
                                </TableCell>

                                {/* Unit 1 - Current */}
                                <TableCell align="center">
                                  {item.unit1_current
                                    ? `${parseFloat(item.unit1_current).toFixed(2)} A`
                                    : "-"}
                                </TableCell>

                                {/* Unit 2 - Voltage */}
                                <TableCell align="center">
                                  {item.unit2_voltage ? `${parseFloat(item.unit2_voltage).toFixed(2)} V` : "-"}
                                </TableCell>

                                {/* Unit 2 - Current */}
                                <TableCell align="center">
                                  {item.unit2_current
                                    ? `${parseFloat(item.unit2_current).toFixed(2)} A`
                                    : "-"}
                                </TableCell>

                                {/* VPR Voltage */}
                                <TableCell align="center">
                                  {item.vpr_voltage ? `${parseFloat(item.vpr_voltage).toFixed(2)} V` : "-"}
                                </TableCell>

                                {/* VPR Current */}
                                <TableCell align="center">
                                  {item.vpr_current
                                    ? `${parseFloat(item.vpr_current).toFixed(2)} A`
                                    : "-"}
                                </TableCell>

                                {/* Humidity */}
                                <TableCell align="center">
                                  {item.humidity ? `${parseFloat(item.humidity).toFixed(2)}%` : "-"}
                                </TableCell>

                                {/* Temperature */}
                                <TableCell align="center">
                                  {item.temperature ? `${parseFloat(item.temperature).toFixed(2)}°C` : "-"}
                                </TableCell>

                                {/* Update On */}
                                <TableCell align="center">
                                  {item.ts
                                    ? new Date(Number(item.ts)).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
                                    : "N/A"}
                                </TableCell>
                              </StyledTableRow>
                            ))}
                        </TableBody>
                      </Table>

                      <TablePagination
                        rowsPerPageOptions={[10, 25, 50]}
                        component="div"
                        count={filteredData.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        style={{ position: "sticky", bottom: 0, background: "white" }}
                      />
                    </TableContainer>

                  </Card>
                ) : null}
              </>
            )}
          </Card>
        </Grid>
      </Grid>
    </LocalizationProvider>
    //  </MainCard>
  );
};

export default FormComponent;
