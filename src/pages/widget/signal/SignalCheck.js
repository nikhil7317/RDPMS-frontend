import {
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
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import CircularProgress from '@mui/material/CircularProgress';
import { TableChart as ExcelIcon } from '@mui/icons-material';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import  { tableCellClasses } from '@mui/material/TableCell';

const SignalCheck = () => {

  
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


  
  const [searchTerm, setSearchTerm] = useState('');
  const [responseData, setResponseData] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  // const { userName } = "rahul.sharma";
  const userdata = JSON.parse(localStorage.getItem('user'))
  console.log('userdata', userdata);
  const [error, setError] = useState('');
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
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
    writeExcelFile(workbook, 'Axle_Counter.xlsx');
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const fetchData = async () => {
    try {
      const commonElements = [];
      // const currentDate = new Date();
      let _apiresponse;
   
      const currentDate = new Date();

      // Set the time to the current time
      const currentHour = currentDate.getHours();
      const currentMinutes = currentDate.getMinutes();
      currentDate.setHours(currentHour, currentMinutes, 0, 0);

      // Subtract 24 hours from the current time
      currentDate.setDate(currentDate.getDate() - 1);

      // Get the start datetime in epoch format
      const startDatetimeEpoch = Math.floor(currentDate.getTime());

      // Set the end datetime as the current time
      const endDatetimeEpoch = Math.floor(new Date().getTime());
      // const zones = getZoneinfo().split(',');
      const response = [];
      const response1 = [];

     
      const rsu_exits = [];
      // for (const rsuId of rsuIds) {
      //   const trimmedRsuId = rsuId.trim();
      const payload = JSON.stringify({ gearType: 3 });
      try {


        _apiresponse = await getRsuconfig(payload);
        const rsuConfig = _apiresponse.cfg_ids;
        let rsuConfigarr = [];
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



        // response.push(rsuConfig);
      } catch (error) {
        console.error('Error retrieving RSU config:', error);
      }
      

      const responseSData = await getALLRSUData(_apiresponse.rsu_ids);
      response1.push(responseSData);
      // }
      const responseData = Object.values(response);
      const responseData1 = Object.values(response1);
      setResponseData(responseData);
      setResponseData1(responseData1);
      setError(null);
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
    setIsLoading(false);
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

    if (Array.isArray(responseData)) {

      const combinedData = [];
      responseData1.forEach((item0) => {
        item0.forEach((item) => {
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
        });
      });
      responseData1.splice(0, responseData1.length);
      setCombinedData(combinedData);
      //console.log(JSON.stringify(combinedData))
    }
  };
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };


  const filteredGears = combinedData.filter((data) =>
    Object.values(data).some((value) => String(value).toLowerCase().includes(searchTerm.toLowerCase()))
  );



  const filteredData = filteredGears.map((item) => {
    const filteredItems = item.gears.filter((gear) => gear.gearType === 3 && item.logic !== 0 && item.logic !== 1 && item.channel <= 500
    );
    return { ...item, gears: filteredItems };
  });




  useEffect(() => {
    setIsLoading(true);
    fetchData();

    const intervalId = setInterval(() => {
      fetchData();
    }, 30000); // call every 15 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // other code
    // fetchData();
    combineResponses();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseData1, responseData]);



  //console.log(JSON.stringify(combinedData));
  return (
    <>
      {error && <div>{error}</div>}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <Tooltip title="Export to Excel">
            <IconButton onClick={handleExportToExcel}>
              <ExcelIcon />
            </IconButton>
          </Tooltip>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <TextField label="Search" variant="outlined" value={searchTerm} onChange={handleSearch} style={{ marginBottom: '10px' }} />
        </div>
      </div>
      {isLoading ? (
        // Render loading GIF or spinner here
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
          <CircularProgress />
        </div>
      ) : (
        <TableContainer component={Paper} sx={{ maxHeight: '600px', overflow: 'auto' }}>
          <Table ref={tableRef} sx={{ minWidth: 650 }} aria-label="sticky table">
            <TableHead>
              <TableRow>
              <StyledTableCell align="center" >S.No</StyledTableCell>
                <StyledTableCell align="center" >rsu_id</StyledTableCell>
               
                <StyledTableCell align="center" >Location</StyledTableCell>
               
                <StyledTableCell align="center" >RGE Voltage</StyledTableCell>
                <StyledTableCell align="center" >RGE Current</StyledTableCell>
                <StyledTableCell align="center" >HGE Voltage</StyledTableCell>
                <StyledTableCell align="center" >HGE Current</StyledTableCell>
                <StyledTableCell align="center" >DGE Voltage</StyledTableCell>
                <StyledTableCell align="center" >DGE Current</StyledTableCell>
                <StyledTableCell align="center" >HHGE Voltage</StyledTableCell>
                <StyledTableCell align="center" >HHGE Current</StyledTableCell>
                <StyledTableCell align="center" >HPR</StyledTableCell>
                <StyledTableCell align="center" >DPR</StyledTableCell>
                <StyledTableCell align="center" >HHPR</StyledTableCell>
          
                <StyledTableCell align="center" >humidity</StyledTableCell>
              
                <StyledTableCell align="center" >temperature</StyledTableCell>

                <StyledTableCell align="center" >Update On</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData &&
                filteredData
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((item, index) => {
                    
                    return (
                      <StyledTableRow key={index}>
                        <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                        
                        <TableCell align="center">{item.rsu_id}</TableCell>
                       
                        <TableCell align="center">{item.station && item.station.loc_code}</TableCell>

               


                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'rge' && channel.unit.toLowerCase() === 'v') {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}


                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'rge' && (channel.unit.toLowerCase() === 'a' || channel.unit.toLowerCase() === 'ma')) {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {channel && channel.unit.toLowerCase() === 'ma' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}


                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'hge' && channel.unit.toLowerCase() === 'v') {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}


                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'hge' && (channel.unit.toLowerCase() === 'a' || channel.unit.toLowerCase() === 'ma')) {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {channel && channel.unit === 'mA' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}



                        {item.channels.map((channel, channelIndex) => {
                          if (
                            channel.name.trim().toLowerCase() === "dge" &&
                            channel.unit.trim().toLowerCase() === "v"
                          ) {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}

                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'dge' && (channel.unit.toLowerCase() === 'a' || channel.unit.toLowerCase() === 'ma')) {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {channel && channel.unit.toLowerCase() === 'ma' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}



                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'hhge' && channel.unit.toLowerCase() === 'v') {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}


                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'hhge' && (channel.unit.toLowerCase() === 'a' || channel.unit.toLowerCase() === 'ma')) {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {channel && channel.unit === 'mA' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}


                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'hpr') {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {item.gears.map((gear) => {
                                  if (gear.gearName.toLowerCase() === 'voltage') {
                                    const channel = item.channels.find((channel) => channel.id === gear.channel);
                                    if (channel && channel.unit === 'v') {
                                      return (item.rms * 1).toFixed(2) + '' + channel.unit;
                                    } else {
                                      return (item.rms * 1).toFixed(2) + '' + channel.unit;
                                    }
                                  } else {
                                    return '-';
                                  }
                                })}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}




                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'dpr') {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {item.gears.map((gear) => {
                                  if (gear.gearName.toLowerCase() === 'voltage') {
                                    const channel = item.channels.find((channel) => channel.id === gear.channel);
                                    if (channel && channel.unit.toLowerCase() === 'v') {
                                      return (item.rms * 1).toFixed(2) + '' + channel.unit;
                                    } else {
                                      return (item.rms * 1).toFixed(2) + '' + channel.unit;
                                    }
                                  } else {
                                    return '-';
                                  }
                                })}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}



                        {item.channels.map((channel, channelIndex) => {
                          if (channel.name.toLowerCase() === 'hhpr') {
                            return (
                              <TableCell key={channelIndex} align="center">
                                {item.gears.map((gear) => {
                                  if (gear.gearName.toLowerCase() === 'voltage') {
                                    // const channelLogic = item.channels.find((channel) => channel.name.toLowerCase() === 'hpr')?.logic;
                                    const channel = item.channels.find((channel) => channel.id === gear.channel);
                                    if (channel && channel.unit.toLowerCase() === 'v') {
                                      return (item.rms * 1).toFixed(2) + '' + channel.unit;
                                    } else {
                                      return (item.rms * 1).toFixed(2) + '' + channel.unit;
                                    }
                                  } else {
                                    return '-';
                                  }
                                })}
                              </TableCell>
                            );
                          } else {
                            return (
                              <TableCell key={channelIndex} align="center">
                                -
                              </TableCell>
                            );
                          }
                        })}

                        <TableCell align="center">{`${item.humidity.toFixed(2)}%`}</TableCell>
                      
                        <TableCell align="center">{`${item.temperature.toFixed(2)}°C`}</TableCell>
                    
                        <TableCell align="center">{new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}</TableCell>
                      </StyledTableRow>
                    );
                  })}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[10, 25, 50, 100, filteredData.length]} // Include -1 for "All" option
            component="div"
            count={filteredData.length} // Total number of rows
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            style={{ position: 'sticky', bottom: 0, background: 'white' }}
          />
        </TableContainer>
      )}
    </>
  );
};

export default SignalCheck;
