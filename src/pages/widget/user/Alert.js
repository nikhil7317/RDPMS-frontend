import {
  Autocomplete,
  Box,
  Button,
  Card,
  Checkbox,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import {
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react'
import { getUserRSUData, setAlertUserRSU } from '_api/rsuAPI';

import ButtonGroup from '@mui/material/ButtonGroup';
import CircularProgress from '@mui/material/CircularProgress';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import Modal from '@mui/material/Modal';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import { styled } from '@mui/material/styles';
import { tableCellClasses } from '@mui/material/TableCell';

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



const modalStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'absolute',
  top: '0',
  left: '0',
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background overlay
};
const closeButtonStyle = {
  marginLeft: 'auto',
  backgroundColor: 'primary',

};
const cardStyle = {
  minWidth: 300,
  maxWidth: 1200,
};







function Alert() {
  const tableRef = useRef(null);
  const [searchTerm, setsearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [rsudata, setRSUDATA] = useState('');

  const [filterresult, setfilterresult] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [selectedUsernames, setSelectedUsernames] = useState([]);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState({});
  const [editRowIndex, setEditRowIndex] = useState(null);
  const [selectedSMSCheckboxes, setSelectedSMSCheckboxes] = useState({});
  const [selectedEmailCheckboxes, setSelectedEmailCheckboxes] = useState({});
  const [data, setData] = useState([]);
  const [filteredRsu, setfilteredRsu] = useState([])
  const [userrsuid, setuserrsuid] = useState([]);
  const [open, setOpen] = React.useState(false);
  const [toopen, settoOpen] = React.useState(false);
  const [message, setMessage] = useState('');






  const handleOpen = (rsuid, rsuloc) => {
    const filteredRsu = data.filter(item => Array.isArray(item.devicersuid) && item.devicersuid.includes(rsuid));
    setSelectedCheckboxes(rsuloc)
    setMessage("Editing alerts for " + rsuloc);
    settoOpen(true)
    setfilteredRsu(filteredRsu)
    // console.log(JSON.stringify(filteredRsu))

    // console.log(data)
    setEditRowIndex(rsuid);
    setOpen(true);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleClose = () => {
    setSelectedSMSCheckboxes({});
    setSelectedEmailCheckboxes({});

    setOpen(false)


  };


  const handleToClose = () => {
    settoOpen(false)
  };

  const handletoClick = () => {
    settoOpen(true);
  };


  const handleEmailCheckboxChange = (email, index) => {

    setSelectedEmailCheckboxes(prevState => {
      const updatedCheckboxes = { ...prevState };

      // Toggle the checkbox value for the specified email
      updatedCheckboxes[email] = !updatedCheckboxes[email];
      return updatedCheckboxes;
    });

  };


  const handleSMSCheckboxChange = (email, index) => {

    setSelectedSMSCheckboxes(prevState => {
      const updatedCheckboxes = { ...prevState };

      // Toggle the checkbox value for the specified email
      updatedCheckboxes[email] = !updatedCheckboxes[email];
      return updatedCheckboxes;
    });

  };


  const handleAddButtonClick = () => {
    setLoading(true)
    settoOpen(true)

    let usernamesArray = []
    // Iterate over selectedSMSCheckboxes keys (email addresses)
    Object.keys(selectedSMSCheckboxes).forEach(email => {
      // Check if the email exists in selectedSMSCheckboxes and selectedEmailCheckboxes
      //if (selectedSMSCheckboxes[email] || selectedEmailCheckboxes[email]) {
      // Create an object with useremail, sms, and email properties based on checkbox values
      const userObject = {
        useremail: email,
        sms: selectedSMSCheckboxes[email] || false,
        email: selectedEmailCheckboxes[email] || false
      };
      // Push the user object to the usernamesArray
      usernamesArray.push(userObject);
      //  }

    });
    const payload = JSON.stringify({
      rsuId: rsudata,
      usernames: usernamesArray
    })

    //console.log(payload)
   // debugger;
    updateAlertData(payload)


  };






  const updateAlertData = async (payload) => {
    const response = await setAlertUserRSU(payload);

    setMessage(response.data);
    setLoading(false);
    fetchData();
    setOpen(false);
    //console.log(response)
  }

  const fetchData = async () => {
    try {

      const response = await getUserRSUData();

      setuserrsuid(response.rsu)
      setData(response.users);
      //    console.log('response', response);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };



  useEffect(() => {
    if (filteredRsu) {

      const initialSelectedSMSCheckboxes = {};
      const initialSelectedEmailCheckboxes = {};

      setSelectedSMSCheckboxes(initialSelectedSMSCheckboxes);
      setSelectedEmailCheckboxes(initialSelectedEmailCheckboxes);
      filteredRsu.forEach((item) => {
        if (Array.isArray(item.alertreceiver) && item.alertreceiver.length > 0) {
          item.alertreceiver.forEach(receiver => {
            const usernames = receiver.usernames;
            if (receiver.rsuId === rsudata) {

              if (Array.isArray(usernames)) {
                usernames.forEach(user => {

                  if (user.sms) {
                    initialSelectedSMSCheckboxes[user.useremail] = true;
                  } else {
                    initialSelectedSMSCheckboxes[user.useremail] = false;
                  }
                  if (user.email) {
                    initialSelectedEmailCheckboxes[user.useremail] = true;
                  } else {
                    initialSelectedEmailCheckboxes[user.useremail] = false;
                  }
                  // return;
                });
              }
            }
            return;
          });
        }
      });
      setSelectedSMSCheckboxes(initialSelectedSMSCheckboxes);
      setSelectedEmailCheckboxes(initialSelectedEmailCheckboxes);
    }
  }, [filteredRsu]);

  useEffect(() => {
    // Fetch data initially
    fetchData();

    // Set up interval to fetch data every 2 minutes
    const intervalId = setInterval(() => {
      fetchData();
    }, 2 * 60 * 1000); // 2 minutes in milliseconds

    // Clean up interval on component unmount or when dependency array changes
    return () => clearInterval(intervalId);
  }, []); // Empty dependency array to run the effect only once when component mounts
  const action = (
    <React.Fragment>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleToClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <>

      <Snackbar
        open={toopen}
        autoHideDuration={3000}
        onClose={handleToClose}
        message={message}
        action={action}
        severity="success"
        variant="filled"

      />

      <Grid container direction="column" minHeight="100vh">
        <Grid item lg={12} md={12} sm={12} xs={12} flexGrow={1}>

          <Card sx={{ px: 3, py: 2, mb: 3 }} style={{ marginTop: '10px', marginBottom: '35px' }}>
            {/* <Card sx={{ px: 3, py: 2, mb: 3 }}> */}
            <Box width="100%" overflow="auto" component="form" >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                }}
              >
                <Stack direction="row" spacing={1}>
                  <form>
                    {/* <Box sx={{ display: 'flex', alignItems: 'center' }}> */}
                    <TableContainer component={Paper} sx={{ width: '100%', maxWidth: 'none', maxHeight: '600px', overflow: 'auto' }}>
                      <Table ref={tableRef} sx={{ minWidth: 1200 }} aria-label="sticky table">
                        <TableHead>
                          <TableRow>
                            <StyledTableCell align="center">SNo.</StyledTableCell>
                            <StyledTableCell align="center" >rsu id</StyledTableCell>
                            <StyledTableCell align="center" >Location</StyledTableCell>
                            <StyledTableCell align="center" >Gear Type</StyledTableCell>
                            <StyledTableCell align="center" >Notify to</StyledTableCell>
                            {/* <StyledTableCell align="center" >Notify By</StyledTableCell> */}
                            <StyledTableCell align="center" >Action</StyledTableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {userrsuid && userrsuid.map((item, index) => (
                            <StyledTableRow key={index} style={{ border: '1px solid #ddd' }}>
                              <TableCell align="center" >{index + 1}</TableCell>
                              <TableCell align="center" justifyContent="center" name="rsuId" >{item.rsuid}</TableCell>
                              <TableCell align="center" justifyContent="center" name="rsuId" >{item.name}</TableCell>
                              <TableCell align="center" justifyContent="center" name="rsuId" >{item.gtype}</TableCell>
                              <TableCell>
                                {item.alertreceiver && (
                                  <div>

                                    {item.alertreceiver.usernames.map((user, idx) => (
                                      <div key={idx}>
                                        {idx + 1}. <b>User:</b> {user.useremail} <b>SMS:</b> {user.sms ? 'Yes' : 'No'} <b>Email:</b> {user.email ? 'Yes' : 'No'}
                                      </div>
                                    ))}

                                  </div>

                                )}
                              </TableCell>

                              {/* <TableCell>
                                                                        {editRowIndex === rsu && (
                                                                            <Stack direction="row" justifyContent="center" spacing={1}>

                                                                                <InputLabel name="usernames">
                                                                                    {selectedCheckboxes[rsu] &&
                                                                                        selectedCheckboxes[rsu].join(', ')}
                                                                                </InputLabel>
                                                                            </Stack>
                                                                        )}
                                                                    </TableCell> */}
                              {/* <TableCell align="center" justifyContent="center">SMS</TableCell> */}
                              <TableCell align="center" justifyContent="center">
                                <Stack direction="row" spacing={2} justifyContent={'center'}>
                                  <Tooltip title="Edit">
                                    <EditIcon sx={{ cursor: 'pointer', color: 'red' }} // Change color to blue
                                      onClick={() => {
                                        handleOpen(item.rsuid, item.name);
                                        setRSUDATA(item.rsuid);

                                      }} ></EditIcon></Tooltip>
                                  {/* <Button variant='contained' sx={{ cursor: 'pointer' }}
                                                                                onClick={(e) => handleSubmit(e, item.rsuid)} type="submit">Update</Button> */}
                                </Stack>
                              </TableCell>
                            </StyledTableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    <Divider />
                    <TablePagination
                      rowsPerPageOptions={[10, 25, 50, 100, { label: 'All', value: -1 }]}
                      component="div"
                      count={searchTerm.length > 1 ? filterresult.length : userrsuid.length} // Dynamically set count based on filtering
                      rowsPerPage={rowsPerPage}
                      page={page}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      sx={{
                        position: 'sticky',
                        bottom: 0,
                        background: 'white',
                        borderTop: '1px solid #ddd',
                        '& .MuiToolbar-root': {
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          width: '100%', // Ensure full width
                          padding: '8px 16px', // Add padding for spacing
                        },
                        '& .MuiToolbar-root .MuiTablePagination-actions': {
                          // Adjust styles for pagination actions
                          flex: 'none', // Prevent actions from growing
                        },
                      }}
                    />


                    {/* </Box> */}
                  </form>
                </Stack>
              </Box>
            </Box>
            {/* </Card> */}

          </Card>
        </Grid>
      </Grid>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
      >

        <div style={{ ...modalStyle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Card style={cardStyle}>

            <CardHeader title={`Alert Modification of ` + selectedCheckboxes} />

            <CardContent>
              <TableContainer component={Paper} sx={{ maxHeight: '600px', overflow: 'auto' }}>
                <Table ref={tableRef} sx={{ minWidth: 900 }} aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      {/* <TableCell align="center" >CheckBox</TableCell> */}

                      <TableCell style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, marginLeft: '20px' }}>S.No</TableCell>
                      <TableCell style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, marginLeft: '20px' }}>Name</TableCell>
                      <TableCell style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, marginLeft: '20px' }}>Email</TableCell>
                      <TableCell style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, marginLeft: '20px' }}>Phone</TableCell>
                      <TableCell style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, marginLeft: '20px' }}>SMS</TableCell>
                      <TableCell style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, marginLeft: '20px' }}>Email</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {
                      filteredRsu && filteredRsu.map((item, index) => (

                        <TableRow align='center' >
                          <TableCell  >
                            {index + 1}
                          </TableCell>
                          <TableCell  >
                            {item.username}
                          </TableCell>

                          <TableCell  >
                            {item.email}
                          </TableCell>
                          <TableCell  >
                            {item.userPhone}
                          </TableCell>

                          <TableCell>
                            <Checkbox
                              checked={selectedSMSCheckboxes[item.email] || false}
                              onChange={() => handleSMSCheckboxChange(item.email, index)}
                            />
                          </TableCell>
                          <TableCell>
                            <Checkbox
                              checked={selectedEmailCheckboxes[item.email] || false}
                              onChange={() => handleEmailCheckboxChange(item.email, index)}
                            />
                          </TableCell>

                        </TableRow>

                      ))
                    }
                    <Stack>



                    </Stack>
                  </TableBody>
                </Table>
              </TableContainer>

            </CardContent>

            <CardActions style={{ justifyContent: 'flex-end' }}>
              {loading ? (
                // Render loading GIF or spinner here
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
                  <CircularProgress />
                </div>
              ) : (
                <ButtonGroup>

                  <Button onClick={handleClose} style={closeButtonStyle} variant="contained">
                    Cancel
                  </Button>

                  <Button onClick={handleAddButtonClick} style={closeButtonStyle} variant="outlined">
                    Update
                  </Button>

                </ButtonGroup>
              )}
            </CardActions>
          </Card>
        </div>


      </Modal>
    </>
  )
}

export default Alert
