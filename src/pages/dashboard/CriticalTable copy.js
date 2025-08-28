import { IconButton,Button, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow , Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';
import CircularProgress from '@mui/material/CircularProgress';
import AWSCognitoContext from 'contexts/AWSCognitoContext';
import Paper from '@mui/material/Paper';
import CloseIcon from '@mui/icons-material/Close';
const CriticalTable = () => {
  const [combinedData, setCombinedData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { userName } = useContext(AWSCognitoContext);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);


  const [isModalOpenclear, setIsModalOpenclear] = useState(false);



  const handleOpenModalClear = () => {
    setIsModalOpenclear(true);
  };

  const handleCloseModalClear = () => {
    setIsModalOpenclear(false);
  };



  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };



  const ACKModal = ({ open, onClose }) => {
    return (
      <Dialog open={open} onClose={onClose}>
        <DialogTitle>Confirm
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        </DialogTitle>
        <DialogContent>
          {/* Your modal content goes here */}
         Are You Sure You Want To Acknowledge.
        </DialogContent>
        <DialogActions>
        <Button onClick={onClose} color="success">
            Yes
          </Button>
          <Button onClick={onClose} color="primary">
            No
          </Button>
        </DialogActions>
      </Dialog>
    );
  };
  



  const ClearModal = ({ open, onClose }) => {
    return (
      <Dialog open={open} onClose={onClose}>
        <DialogTitle>Clear Alert
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        </DialogTitle>
        <DialogContent>
          {/* Your modal content goes here */}
         Are You Sure You Want To Clear.
        </DialogContent>
        <DialogActions>
        <Button onClick={onClose} color="success">
            Yes
          </Button>
          <Button onClick={onClose} color="primary">
            No
          </Button>
        </DialogActions>
      </Dialog>
    );
  };




  const getTimeDifference = (ts) => {
    if (!ts) {
      return { hours: 0, minutes: 0 }; // Return 0 hours and 0 minutes for invalid or missing ts values
    }

    const currentTime = new Date();
    const itemTime = new Date(ts); // Convert epoch time to milliseconds
    const timeDifference = currentTime.getTime() - itemTime.getTime();

    const hours = Math.floor(timeDifference / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference / (1000 * 60)) % 60);

    return { hours, minutes };
  };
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

    response1.splice(0, response1.length);
    combineResponses(responseData, responseData1);
    //setResponseData(responseData);
    //setResponseData1(responseData1);
    setIsLoading(false); 
  };

  const combineResponses = (responseData, responseData1) => {
    if (Array.isArray(responseData)) {
      const combinedData = [];

    //  console.log(JSON.stringify(responseData1));
      responseData1.forEach((item0) => {

        item0.forEach((item) => {


         // console.log(item.cfg_id)
          let array = [];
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

      //console.log('responseData  ' + JSON.stringify(combinedData));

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

  useEffect(() => {
    setIsLoading(true); 
    fetchData();
    const intervalId = setInterval(() => {
      fetchData();
    }, 60000); // call every 30 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // useEffect(() => {
  //   // other code
  //   // fetchData();
  //   combineResponses();

  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  let filteredGearsCountTable = 0;
  combinedData.reduce((count, item) => {
    const filteredGears = item.gears.filter(
      (gear) =>
        ((gear.gearType === 0 || gear.gearType === 1 || gear.gearType === 3 || gear.gearType === 4 || gear.gearType === 5) &&
          Math.min(...item.channels.map((channel) => channel.minfv)) >= item.rms) ||
        Math.min(...item.channels.map((channel) => channel.maxfv)) <= item.rms
    );
    if (filteredGears.length > 0) {
      return (filteredGearsCountTable += 1);
    } else {
      return count;
    }
  }, 0);




  return (
    <>
    {isLoading ? (
      // Render loading GIF or spinner here
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </div>
    ) : (
    <Grid sx={{ maxWidth: '100%', maxHeight: '100%', border: '1px solid black' }}>
         <ACKModal open={isModalOpen} onClose={handleCloseModal} />

         <ClearModal open={isModalOpenclear} onClose={handleCloseModalClear} />
   
      <TableContainer component={Paper} sx={{ height: '270px', overflow: 'auto' }}>
        
        <Table size="small" sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Date/Time</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Severity</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Location</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Gear Type</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Point Name</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Sensor Type</TableCell>

              {/* <TableCell align="center">Alarm Name</TableCell>
              
              <TableCell align="center">Trigger Val</TableCell> */}
              {/* <TableCell align="center">Ack By</TableCell> */}
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Ack time</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Value</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Active Duration</TableCell>
              
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Comment</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Cleared By </TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Cleared On</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Action</TableCell>
              {/* <TableCell align="center">Update On</TableCell> */}
            </TableRow>
          </TableHead>

          <TableBody>
            {combinedData &&
              combinedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item, index) => {
          
                  const filteredGears = item.gears.filter(
                    (gear) =>
                      gear.gearType === 1 || gear.gearType === 3 || gear.gearType === 4 || gear.gearType === 5
                  );
                  if (filteredGears.length === 0) {
                    return null; // Skip rendering if there are no gears with gearType === 3
                  }

                  const minfv = Math.min(...item.channels.map((channel) => channel.minfv));
                  const maxfv = Math.max(...item.channels.map((channel) => channel.maxfv));


                  if (item.channels.some((channel) => channel.unit.toLowerCase() === 'v') &&     minfv >= (item.rms * 1).toFixed(2) || maxfv <= (item.rms * 1).toFixed(2)   ) {

                    // Rendering logic for 'v' unit
                    return (
                      <TableRow key={index}>
                        <TableCell align="center">
                          {new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                        </TableCell>




                        {item.channels.map((channel, channelIndex) => {

                          return (
                            <React.Fragment key={channelIndex}>
                              {/* <TableCell align="center">{channel.zero_offset}</TableCell> */}
                              {minfv >= (item.rms * 1).toFixed(2) ? (
                                <TableCell align="center">
                                  <span style={{ color: 'black', backgroundColor: '#f5f24e' }}>
                                  <div style={{ color: 'black', backgroundColor: '#f5f24e' }}>
                                    Warning
                                    </div>
                                    </span>
                                </TableCell>
                              ) : maxfv <= (item.rms * 1).toFixed(2) ? (
                                <TableCell align="center">
                                  <span style={{ color: 'white', backgroundColor: '#f76868' }}>
                                  <div style={{ color: 'white', backgroundColor: '#f76868' }}>
                                    Critical
                                    </div>
                                    </span>
                                </TableCell>
                              ) : null}
                            </React.Fragment>
                          );

                        })}

                        <TableCell align="center">{item.station.loc_code}</TableCell>

                        {filteredGears.map((gear, gearIndex) => (
                          <React.Fragment key={gearIndex}>
                            <TableCell align="center">
                              {(() => {
                                switch (gear.gearType) {

                                  case 0:
                                    return 'Point Machine';
                                  case 1:
                                    return 'Track Circuit - Relay End';
                                  case 2:
                                    return 'Track Circuit - Feed End';
                                  case 3:
                                    return 'LED Signal';
                                  case 4:
                                    return 'Axle Counter';
                                  case 5:
                                    return 'L C Gate';
                                  default:
                                    return 'N/A';
                                }
                              })()}
                            </TableCell>
                            {/* <TableCell align="center">{gear.gearName || 'N/A'}</TableCell>  */}
                          </React.Fragment>
                        ))}
                        {item.channels.map((channel, channelIndex) => (
                          <React.Fragment key={channelIndex}>
                            <TableCell align="center">{channel.name}</TableCell>
                          </React.Fragment>
                        ))}
                        {item.gears.map((gear, gearIndex) => (
                          <React.Fragment key={gearIndex}>
                            <TableCell align="center">{gear.gearName || 'N/A'}</TableCell>
                         
                          </React.Fragment>
                        ))}

                        <TableCell align="center">-</TableCell>


                        <TableCell align="center">
                      {item.gears.map((gear) => {
                        if (gear.gearName.toLowerCase() === 'current' || gear.gearName.toLowerCase() === 'voltage') {
                          const channel = item.channels.find((channel) => channel.id === gear.channel);
                          if (channel && channel.unit.toLowerCase() === 'ma' || channel.unit.toLowerCase() === 'a') {
                            return ((item.peak * 1000).toFixed(2)) + " " + channel.unit;
                          } else {
                            return (item.peak * 1).toFixed(2)+ " " + channel.unit;
                          }
                        } else {
                          return '-';
                        }
                      })}
                    </TableCell> 

                        <TableCell align="center">
                          {item.ts ? `${getTimeDifference(item.ts).hours} hrs ${getTimeDifference(item.ts).minutes} mins` : 'N/A'}
                        </TableCell>


                        <TableCell align="center">-</TableCell>
                        <TableCell align="center">-</TableCell>
                        <TableCell align="center">-</TableCell>
                        <TableCell align="center">
                          <div style={{ display: 'flex', gap: '1px' }}>
                            <Button size="small" variant="contained" style={{ backgroundColor: 'grey' }}>
                              Ack
                            </Button>
                            <Button size="small" variant="contained" style={{ backgroundColor: 'grey' }}>
                              Clear
                            </Button>
                          </div>
                        </TableCell>



                      </TableRow>
                    );
                    
                  } else if (item.channels.some((channel) => ['ma', 'a'].includes(channel.unit.toLowerCase())) &&
                   minfv >= (item.rms * 1000).toFixed(2) || maxfv <= (item.rms * 1000).toFixed(2)   ) {
                    // Rendering logic for 'ma' or 'a' units
                    return (
                      <TableRow key={index}>
                        <TableCell align="center">
                          {new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                        </TableCell>




                        {item.channels.map((channel, channelIndex) => {

                          return (
                            <React.Fragment key={channelIndex}>
                              {/* <TableCell align="center">{channel.zero_offset}</TableCell> */}
                              {minfv >= (item.rms * 1000).toFixed(2) ? (
                                <TableCell align="center">
                                  <span>
                                  <div style={{ color: 'black', backgroundColor: '#f5f24e' }}>
                                    Warning
                                    </div>
                                    </span>
                                </TableCell>
                              ) : maxfv <= (item.rms * 1000).toFixed(2) ? (
                                <TableCell align="center">
                                  <span>
                                    <div style={{ color: 'white', backgroundColor: '#f76868' }}>
                                    Critical
                                    
                                    </div>
                                    </span>
                                </TableCell>
                              ) : null}
                            </React.Fragment>
                          );

                        })}
                        <TableCell align="center">{item.station.loc_code}</TableCell>

                        {filteredGears.map((gear, gearIndex) => (
                          <React.Fragment key={gearIndex}>
                            <TableCell align="center">
                              {(() => {
                                switch (gear.gearType) {

                                  case 0:
                                    return 'Point Machine';
                                  case 1:
                                    return 'Track Circuit - Relay End';
                                  case 2:
                                    return 'Track Circuit - Feed End';
                                  case 3:
                                    return 'LED Signal';
                                  case 4:
                                    return 'Axle Counter';
                                  case 5:
                                    return 'L C Gate';
                                  default:
                                    return 'N/A';
                                }
                              })()}
                            </TableCell>
                            {/* <TableCell align="center">{gear.gearName || 'N/A'}</TableCell>   */}
                          </React.Fragment>
                        ))}


                        {item.channels.map((channel, channelIndex) => (
                          <React.Fragment key={channelIndex}>
                            <TableCell align="center">{channel.name}</TableCell>
                          </React.Fragment>
                        ))}

                         {item.gears.map((gear, gearIndex) => (
                          <React.Fragment key={gearIndex}>
                            <TableCell align="center">{gear.gearName || 'N/A'}</TableCell>
                          </React.Fragment>
                        ))}

                        <TableCell align="center">-</TableCell>

                        <TableCell align="center">
                      {item.gears.map((gear) => {
                        if (gear.gearName.toLowerCase() === 'current' || gear.gearName.toLowerCase() === 'voltage') {
                          const channel = item.channels.find((channel) => channel.id === gear.channel);
                          if (channel && channel.unit.toLowerCase() === 'ma' || channel.unit.toLowerCase() === 'a') {
                            return (item.peak * 1000).toFixed(2)+ " " + channel.unit;
                          } else {
                            return (item.peak * 1).toFixed(2)+ " " + channel.unit;
                          }
                        } else {
                          return '-';
                        }
                      })}
                    </TableCell> 
                        <TableCell align="center">
                          {item.ts ? `${getTimeDifference(item.ts).hours} hrs ${getTimeDifference(item.ts).minutes} mins` : 'N/A'}
                        </TableCell>




                        <TableCell align="center">-</TableCell>
                        <TableCell align="center">-</TableCell>
                        <TableCell align="center">-</TableCell>
                        <TableCell align="center">
                          <div style={{ display: 'flex', gap: '1px' }}>
                            <Button size="small" variant="contained"  onClick={handleOpenModal} style={{ backgroundColor: 'grey' }}>
                              Ack
                            </Button>
                            <Button size="small" variant="contained" onClick={handleOpenModalClear} style={{ backgroundColor: 'grey' }}>
                              Clear
                            </Button>
                          </div>
                       
                        </TableCell>



                      </TableRow>
                    );
                  }
                })}
          </TableBody>
   
        </Table>

        {/* </Grid>
        <Grid item lg={12} md={12} sm={12} xs={12}> */}
        <TablePagination
          rowsPerPageOptions={[10, 25, 50]}
          component="div"
          count={filteredGearsCountTable} // Total number of rows
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          style={{ position: 'sticky', bottom: 0, background: 'white' }}
        />
      </TableContainer>
     
    </Grid>
    )}
    </>
  );
};

export default CriticalTable;
