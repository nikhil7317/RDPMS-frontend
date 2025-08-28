import {
  Card,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { utils as XLSXUtils, writeFile as writeExcelFile } from 'xlsx';
import {getRsuconfigALL, getSingleRSUData} from '_api/rsuAPI';

import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'; // Replace 'date-fns' with your preferred date library
import CircularProgress from '@mui/material/CircularProgress';
import { TableChart as ExcelIcon } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import  { tableCellClasses } from '@mui/material/TableCell';

//,getSingleRSUData
//getZoneinfo








const AxleReport = () => {
  let _apiresponse;
  const [responseData, setResponseData] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  const [filterresult, setfilterresult] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  // const { userName } = "rahul.sharma";
  const userdata=JSON.parse(localStorage.getItem('user'));

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };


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


  useEffect(() => {
    fetchData();
    setIsLoading(true); 
    const intervalId = setInterval(() => {
      fetchData();
    }, 10000); // call every 40 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const fetchData = async () => {
    const commonElements=[];
    const response = [];
    const response1 = [];
    const rsu_exits=[];
    
   

    // const payload = JSON.stringify({
    //   rsu_by_uname: { rsu_uname: `${userName}_ROK` }
    // });

    // const responseRSU = await getRsuid(payload);
    // const rsuIds = responseRSU[0].rsu_id.split(',');

    // for (const rsuId of rsuIds) {
     
      // const trimmedRsuId = rsuId.trim();
      const payload = JSON.stringify([3,4 ]);
      try {
      //  debugger;
        _apiresponse=await getRsuconfigALL(payload);
        const rsuConfig = _apiresponse.cfg_ids;
       
        response.push(rsuConfig);
      } catch (error) {
        console.error('Error retrieving RSU config:', error);
      }
    // }

    // const payloadAxleLive = JSON.stringify({
    //   rsu_live_count: { rsu_id: responseRSU[0].rsu_id }
    // });
    const responseAxel = await getSingleRSUData(_apiresponse.rsu_ids);


    const responseData = Object.values(response);
    const responseData1 = Object.values(responseAxel);
    response1.splice(0, response1.length);
    combineResponses(responseData,responseData1);
    setResponseData(responseData);
    setResponseData1(responseData1);
    setIsLoading(false); 
  };

  //const processedData = [];
  const combineResponses = (responseData,responseData1) => {
    if (Array.isArray(responseData)) {
      //  let counter = 0; // Counter variable to keep track of the index
      const combinedData = [];
      responseData1.forEach((item) => {
        // item0.forEach((item) => {
          let array = [];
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
        // });
      });
      responseData1.splice(0, responseData1.length);

      setCombinedData(combinedData.sort((a, b) => b.ts - a.ts));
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
  const handleSearch = (e) => {
    setfilterresult(combinedData)
    const search = e.target.value;
    setSearchTerm(search);
    if (search != null) {
      const filterdata = combinedData.filter((item) => {
        return Object.values(item).join('').toLowerCase().includes(search.toLowerCase())
      })
      setCombinedData(filterdata)
    } else {
      setCombinedData(filterresult);
    }
  };

  useEffect(() => {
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

              
            {isLoading ? (
      // Render loading GIF or spinner here
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </div>
    ) : (
              <TableContainer component={Paper} sx={{ height: '650px', overflow: 'auto' }}>
                <Table ref={tableRef} sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                    <StyledTableCell align="center"  >S.No</StyledTableCell>
                    <StyledTableCell align="center"  >Station Code</StyledTableCell>
                    <StyledTableCell align="center"  >RSU ID</StyledTableCell>
                    <StyledTableCell align="center"  >Name</StyledTableCell>
                    <StyledTableCell align="center"  >Location</StyledTableCell>
                      <StyledTableCell align="center"  >Sensor Type</StyledTableCell>
                    

                      {/* <TableCell align="center">Station Name</TableCell> */}
                     
                     

                     

                      {/* <TableCell align="center">ts_map</TableCell> */}
                      {/* <StyledTableCell align="center"  >peak</StyledTableCell> */}
                      {/* <TableCell align="center">cfg_id</TableCell> */}
                      <StyledTableCell align="center"  >rms</StyledTableCell>
                      <StyledTableCell align="center"  >relay status</StyledTableCell>
                      <StyledTableCell align="center"  >Unit</StyledTableCell>
                   
                      <StyledTableCell align="center"  >humidity</StyledTableCell>

                      <StyledTableCell align="center"  >temperature</StyledTableCell>
                 
                      <StyledTableCell align="center"  >Update On</StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {combinedData &&
                      combinedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((item, index) => {
                        const filteredGears = item.gears.filter(
                          (gear) =>
                            gear.gearType === 0 || gear.gearType === 1 ||  gear.gearType === 2 || gear.gearType === 3 || gear.gearType === 4 || gear.gearType === 5
                        );
                        if (filteredGears.length === 0) {
                          return null; // Skip rendering if there are no gears with gearType === 3
                        }
                        return (

                          
                          <StyledTableRow key={index}>
                              <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                              <TableCell align="center">{item.station && item.station.code}</TableCell>
                             
                                <TableCell align="center">{item.rsu_id && item.rsu_id}</TableCell>
                                <TableCell align="center">{item.station && item.station.loc_code}</TableCell>
                                {item.channels.map((channel, channelIndex) => (
                              <React.Fragment key={channelIndex}>
                                <TableCell align="center">{channel.name}</TableCell>
                              </React.Fragment>
                            ))}
                            {filteredGears.map((gear, gearIndex) => (
                              <React.Fragment key={gearIndex}>
                                <TableCell align="center">{gear.gearName || 'N/A'}</TableCell>
                               
                              </React.Fragment>
                            ))}
                         
                          
                         
                          

                            {/* <TableCell align="center">
                              {item.gears.map((gear) => {
                                if (
                                  gear.gearName.toLowerCase() === '24vdc' ||
                                  gear.gearName.toLowerCase() === '100ma' ||
                                  gear.gearName.toLowerCase() === 'current' ||
                                  gear.gearName.toLowerCase() === 'voltage'
                                ) {
                                  const channel = item.channels.find((channel) => channel.id === gear.channel);
                                  if (channel && channel.unit.toLowerCase() === 'ma') {
                                    return (item.peak * 1000).toFixed(2);
                                  } else {
                                    return (item.peak * 1).toFixed(2);
                                  }
                                } else {
                                  return '-';
                                }
                              })}
                            </TableCell> */}

                            <TableCell align="center">
                              {item.gears.map((gear) => {
                                if (
                                  gear.gearName.toLowerCase() === '24vdc' ||
                                  gear.gearName.toLowerCase() === '100ma' ||
                                  gear.gearName.toLowerCase() === 'current' ||
                                  gear.gearName.toLowerCase() === 'voltage'
                                ) {
                                  const channel = item.channels.find((channel) => channel.id === gear.channel);
                                  if (channel && channel.unit.toLowerCase() === 'ma') {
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

                            <TableCell align="center">{`${item.humidity.toFixed(2)}%`}</TableCell>
                      <TableCell align="center">{`${item.temperature.toFixed(2)}°C`}</TableCell>
                           
                          
                            <TableCell align="center">
                              {new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                            </TableCell>
                          </StyledTableRow>
                        );
                      })}
                  </TableBody>
                </Table>

                {/* </Grid>
        <Grid item lg={12} md={12} sm={12} xs={12}> */}
                <TablePagination
                  rowsPerPageOptions={[10, 25, 50,{label:'All',value:-1}]}
                  component="div"
                  //count={searchTerm.length > 1 ? combinedData.length : ""} // Dynamically set count based on filtering
                  // count={combinedData.length} // Total number of rows
                  count={searchTerm.length > 1 ? combinedData.length : searchTerm.length <= 1 ? combinedData.length : ""}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  style={{ position: 'sticky', bottom: 0, background: 'white' }}
                />
              </TableContainer>
    )}
            </Card>
          </Card>
        </Grid>
      </Grid>
    </LocalizationProvider>
   
  );
};

export default AxleReport;
