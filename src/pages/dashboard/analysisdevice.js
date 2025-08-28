/* eslint-disable */

import {
  Box,
  Grid,
  ListItemIcon,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import AxleCounterActive from './chart/axlecounter/axlecounterActive';
import AxleCounterIcon from '@mui/icons-material/Train';
import AxleCounterInActive from './chart/axlecounter/axlecounterInActive';
import CardContent from '@mui/material/CardContent';
// import DonutChart from './chart/donutgraph';
import InfoIcon from '@mui/icons-material/Info';
import LCBoomBarrierActive from './chart/lcboombarrier/lcboombarrierActive';
import LCBoomBarrierInActive from './chart/lcboombarrier/lcboombarrierInActive';
import PointMachineActive from './chart/pointmachine/pointmachineActive';
import PointMachineInActive from './chart/pointmachine/pointmachineInActive';
import RvHookupTwoToneIcon from '@mui/icons-material/RvHookupTwoTone';
import SignalActive from './chart/signal/signalActive';
import SignalInActive from './chart/signal/signalInActive';
import Tooltip from '@mui/material/Tooltip';
import TrackCircuitActive from './chart/trackcircuit/trackcircuitActive';
import TrackCircuitInActive from './chart/trackcircuit/trackcircuitInActive';
import TrafficIcon from '@mui/icons-material/Traffic';
import Typography from '@mui/material/Typography';
import axios from 'utils/axios';
import { getRsuActiveStatusALL } from '../../_api/rsuAPI'
import { styled } from '@mui/material/styles';
import { tableCellClasses } from '@mui/material/TableCell';

// import { getALLRSUData, getDashCharts } from '_api/rsuAPI';
// import Tooltip  from '@mui/material';
// import Tooltip from '@mui/material/Tooltip';
//import Box from '@mui/material/Box';


const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary
}));

export default function BasicCard({ livedata, sections }) {
  const [open, setOpen] = React.useState(false);
  // const handleOpen = () => setOpen(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const handleClose = () => setOpen(false);
  const [open1, setOpen1] = React.useState(false);
  const handleOpen1 = () => setOpen1(true);
  const handleClose1 = () => setOpen1(false);
  const [signalLive, setSignalLive] = useState([]);
  const [signalNotLive, setSignalNotLive] = useState([]);
  const [info, setInfo] = useState([]);
  const [totalsignal, setTotalSignal] = useState(0);
  const [axleLive, setAxleLive] = useState(0);
  const [axleNotLive, setAxleNotLive] = useState(0);
  const [totalaxle, setTotalAxle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [data, setData] = useState([]);
  const [active, setActive] = useState(true);
  const [gearTypeCounts, setGearTypeCounts] = useState({});
  const { Axle_Counter = {}, LED_Signal = {} } = gearTypeCounts


  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0,
    },
  }));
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
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };


  const iconStyle = {
    fontSize: '24px',
    color: isHovered ? 'red' : 'grey'
  };
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    right: '50%',
    transform: 'translate(-50%, -50%)',
    width: '50%',
    bgcolor: 'background.paper',
    // border: '2px solid #000',
    // boxShadow: 10,
    p: 2,
  };


  const handleOpen = (data) => {
    setInfo(data);
    console.log(info);
    //debugger;
    setOpen(true);
  };


  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await getRsuActiveStatusALL();
        setGearTypeCounts(response.gearTypeCounts);
        setData(response.data)
      }
      catch (err) {
        console.log(err)
      }
    }
    fetchdata();
    const interval = setInterval(fetchdata, 5 * 60 * 1000); // 5 minutes in milliseconds

    // Cleanup function to clear interval on component unmount
    return () => clearInterval(interval);
  }, [setGearTypeCounts, setData, setSignalLive, setSignalNotLive])


  useEffect(() => {

    const filteredDataSignaltotal = livedata.filter(item => item.geartype === 'Signal');
    const filteredDataSignalLive = livedata.filter(item => item.geartype === 'Signal' && item.status === true);
    const filteredDataSignalNotLive = livedata.filter(item => item.geartype === 'Signal' && item.status === false);

    const filteredDataaxletotal = livedata.filter(item => item.geartype === 'Axle Counter');
    const filteredDataaxleLive = livedata.filter(item => item.geartype === 'Axle Counter' && item.status === true);
    const filteredDataaxleNotLive = livedata.filter(item => item.geartype === 'Axle Counter' && item.status === false);


    setSignalNotLive(filteredDataSignalNotLive);
    setSignalLive(filteredDataSignalLive);
    setTotalSignal(filteredDataSignaltotal);
    setAxleLive(filteredDataaxleLive);
    setAxleNotLive(filteredDataaxleNotLive);
    setTotalAxle(filteredDataaxletotal);
  }, [livedata]);


  return (

    <Grid container spacing={2} columns={{ xs: 6, sm: 8, md: 12, lg: 15 }}>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <Item sx={{ border: '2px solid #6C5FFF', borderRadius: '15px', background: "#e8eaf6" }}>
          <CardContent
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: 'px solid #6C5FFF',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #372EB6, #6C5FFF, #9381FF)',
              padding: '0',
              height: '4.375rem',
              color: 'white',
            }}


          >
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'left' }}>
                <ListItemIcon sx={{ display: 'flex', paddingTop: '7px', justifyContent: 'flex-start' }}>
                  <img
                    src="/traffic-light.png"
                    alt="LED Signal"
                    style={{ color: 'white', width: '45px', height: '55px', borderRadius: '15px', background: 'white', margin: "5px" }}
                  />
                </ListItemIcon>
                <Typography
                  sx={{
                    marginTop: '-30px',
                    fontSize: 14,
                    color: 'white',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '10px'
                  }}
                >
                  LED SIGNAL
                </Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <Typography
                  sx={{ fontSize: 24, color: 'white', fontWeight: 'bold', marginTop: '-30px', marginRight: '10px', marginLeft: '5px' }}
                  color="text.default"
                >
                  {(LED_Signal.active ? parseInt(LED_Signal.active) : 0)}/{(LED_Signal.active ? parseInt(LED_Signal.active) : 0) + (LED_Signal.inactive ? parseInt(LED_Signal.inactive) : 0)}

                </Typography>
                {/* <InfoIcon sx={{  color: 'white',marginLeft: '5px'}}/> */}
                <Tooltip title="Total Signal" placement='top'>
                  <div style={{ color: 'white', marginLeft: '5px', marginTop: '-30px' }}>
                    <InfoIcon sx={{ cursor: "pointer" }} onClick={() => handleOpen(totalsignal)} />
                  </div>
                </Tooltip>
              </Grid>
            </Grid>
          </CardContent>
          <CardContent sx={{ padding: 0, marginBottom: '-25px' }}>
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <SignalActive value={(LED_Signal.active ? parseInt(LED_Signal.active) : 0)} totvalue={(LED_Signal.active ? parseInt(LED_Signal.active) : 0) + (LED_Signal.inactive ? parseInt(LED_Signal.inactive) : 0)} color="green" />
                {/* <SignalInActive value={active ? LED_Signal.active : LED_Signal.inactive} color={active ? 'green' : 'red'} /> */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    background: "linear-gradient(135deg, #28A745, #4CAF50)",
                    padding: "6px 10px",
                    borderRadius: "8px",
                    boxShadow: "0 2px 6px rgba(72, 239, 128, 0.4)",
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "12px",
                    cursor: "pointer",
                    transition: "background 0.3s ease",
                    "&:hover": {
                      background: "linear-gradient(135deg, #1E7A35, #388E3C)"
                    },
                  }}

                >
                  <Typography
                    sx={{ fontSize: "12px", cursor: "pointer" }}
                    onClick={() => handleOpen(signalLive)}
                  >
                    Active
                  </Typography>
                </Box>


              </Grid>

              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <SignalInActive value={(LED_Signal.inactive ? parseInt(LED_Signal.inactive) : 0)} totvalue={(LED_Signal.active ? parseInt(LED_Signal.active) : 0) + (LED_Signal.inactive ? parseInt(LED_Signal.inactive) : 0)} color="red" />
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    background: "linear-gradient(135deg, #6C757D, #495057)",
                    padding: "6px 12px",
                    borderRadius: "8px",
                    boxShadow: "0 2px 6px rgba(108, 117, 125, 0.4)",
                    color: "white",
                    fontWeight: "bold",
                    fontSize: "12px",
                    cursor: "pointer",
                    transition: "background 0.3s ease",
                    "&:hover": {
                      background: "linear-gradient(135deg, #5A6268, #3E444A)", // Darker gray on hover
                    },
                  }}
                  onClick={() => handleOpen(signalNotLive)}
                >
                  <Typography sx={{ fontSize: "12px", color: "#D6D6D6", cursor: "pointer" }}>
                    Inactive
                  </Typography>
                </Box>

              </Grid>
            </Grid>
          </CardContent>
        </Item>
      </Grid>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <TableContainer component={Paper} sx={{ minHeight: '0px', maxHeight: '500px', overflow: 'auto' }}>

            <Table size="small" sx={{ minWidth: 650 }} aria-label="simple table">

              <TableHead>

                <TableRow>
                  <StyledTableCell align="center">S.No</StyledTableCell>
                  <StyledTableCell align="center">RSU ID</StyledTableCell>
                  <StyledTableCell align="center">Gear Type</StyledTableCell>
                  <StyledTableCell align="center">Gear Name</StyledTableCell>
                  <StyledTableCell align="center">Last Activity</StyledTableCell>
                  <StyledTableCell align="center">Status</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {info.length > 0 && info.map((item, index) => (
                  <StyledTableRow key={index}>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">{item.id}</TableCell>
                    <TableCell align="center">{item.geartype}</TableCell>
                    <TableCell align="center">{item.name}</TableCell>
                    <TableCell align="center">
                      {new Date(item.ts).toLocaleString('en-IN', {
                        timeZone: 'Asia/Kolkata',
                        day: 'numeric',
                        month: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: 'numeric',
                        second: 'numeric',
                        hour12: true // Use 12-hour format
                      })}
                    </TableCell>
                    <TableCell align="center">{item.status ? 'Active' : 'Inactive'}</TableCell>
                  </StyledTableRow>
                ))}

              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[10, 15, 20]}
              component="div"
              count={info.length} // Total number of rows
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              style={{ position: 'sticky', bottom: 0, background: 'white' }}
            />
          </TableContainer>
        </Box>
      </Modal>
      {/* Start Axle */}
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <Item sx={{ border: '2px solid #10A8FD', borderRadius: '15px', background: "#e3f2fd" }}>
          <CardContent
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: '0px solid #10A8FD',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #10A8FD, #0E6EB8)',
              padding: '0',
              height: '4.375rem',
              color: 'white'
            }}
          >
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'left' }}>
                <ListItemIcon sx={{ display: 'flex', paddingTop: '7px', justifyContent: 'flex-start' }}>
                  <img
                    // src="/axle_Counter.png"
                    src="/axle_counter1.png"
                    alt="Axle Counter"
                    style={{ color: 'white', width: '45px', height: '55px', borderRadius: '15px', background: 'white', margin: "5px" }}
                  />
                </ListItemIcon>
                <Typography
                  sx={{
                    marginTop: '-30px',
                    fontSize: 14,
                    color: 'white',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '10px'
                  }}
                >
                  AXLE COUNTER
                </Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <Typography
                  sx={{ fontSize: 24, color: 'white', fontWeight: 'bold', marginTop: '-30px', marginRight: '10px', marginLeft: '5px' }}
                  color="text.default"
                >

                  {(Axle_Counter.active ? parseInt(Axle_Counter.active) : 0)}/{(Axle_Counter.active ? parseInt(Axle_Counter.active) : 0) + (Axle_Counter.inactive ? parseInt(Axle_Counter.inactive) : 0)}

                  {/* {Axle_Counter.active}/{parseInt(Axle_Counter.active) + parseInt(Axle_Counter.inactive)} */}
                </Typography>
                {/* <InfoIcon sx={{  color: 'white',marginLeft: '5px'}}/> */}
                <Tooltip title="Total Axle Counter" placement='top'>
                  <div style={{ color: 'white', marginLeft: '5px', marginTop: '-30px' }}>
                    <InfoIcon sx={{ cursor: "pointer" }} onClick={() => handleOpen(totalaxle)} />
                  </div>
                </Tooltip>
              </Grid>
            </Grid>
          </CardContent>

          <CardContent sx={{ padding: 0, marginBottom: '-25px' }}>
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <AxleCounterActive value={(Axle_Counter.active ? parseInt(Axle_Counter.active) : 0)} totvalue={(Axle_Counter.active ? parseInt(Axle_Counter.active) : 0) + (Axle_Counter.inactive ? parseInt(Axle_Counter.inactive) : 0)} color="green" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #28A745, #4CAF50)',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(72, 239, 128, 0.4)',
                    color: 'white',
                    fontWeight: 'bold',
                    transition: "background 0.3s ease",
                    fontSize: '12px',
                    "&:hover": {
                      background: "linear-gradient(135deg, #1E7A35, #388E3C)"
                    },

                  }}
                >
                  <Typography sx={{ fontSize: '12px', cursor: "pointer" }} onClick={() => handleOpen(axleLive)}>Active</Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: 'white',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFD700' }, 
                    }}
                    onClick={() => handleOpen(axleLive)}
                  /> */}
                </Box>
              </Grid>

              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <AxleCounterInActive value={(Axle_Counter.inactive ? parseInt(Axle_Counter.inactive) : 0)} totvalue={(Axle_Counter.active ? parseInt(Axle_Counter.active) : 0) + (Axle_Counter.inactive ? parseInt(Axle_Counter.inactive) : 0)} color="red" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #6C757D, #495057)',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(108, 117, 125, 0.4)',
                    color: 'white',
                    fontWeight: 'bold',
                    transition: "background 0.3s ease",
                    fontSize: '12px',
                    "&:hover": {
                      background: "linear-gradient(135deg, #5A6268, #3E444A)", 
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '12px', color: '#D6D6D6', cursor: "pointer" }} onClick={() => handleOpen(axleNotLive)}>
                    Inactive
                  </Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: '#B0B0B0',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFFFFF' }, 
                    }}
                    onClick={() => handleOpen(axleNotLive)}
                  /> */}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Item>
      </Grid>
      <Modal
        open={open1}
        onClose={handleClose1}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <TableContainer>
            <TableHead>
              <TableRow>
                <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, fontWeight: 'bold' }}>RSUID</TableCell>
                <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, fontWeight: 'bold' }}>Gear Type</TableCell>
                <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1, fontWeight: 'bold' }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  {data.length > 0 && data.map(item => item.rsuId).join(', ')}</TableCell>
                <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>{data.length > 1 && (data[1].gearType ? data[1].gearType : 0)}</TableCell>
                <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>{data.length > 1 && (data[1].status ? data[1].status : "")}</TableCell>
              </TableRow>
            </TableBody>
          </TableContainer>
        </Box>
      </Modal>
      {/* End Axle */}
      {/* Start Tack Circuit */}

      <Grid item xs={12} sm={6} md={4} lg={3}>
        <Item sx={{ border: '2px solid #F39C12', borderRadius: '15px', background: "#ffebee" }}>
          <CardContent
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: '0px solid #F39C12',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #F39C12, #FF5733, #FF8C00)',
              padding: '0',
              height: '4.375rem',
            }}
          >
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'left' }}>
                <ListItemIcon sx={{ display: 'flex', paddingTop: '7px', justifyContent: 'flex-start' }}>
                  <img
                    src="/Track_Circuit.png"

                    alt="Track Circuit"
                    style={{ color: 'white', width: '45px', height: '55px', borderRadius: '15px', background: 'white', margin: "5px" }}
                  />
                </ListItemIcon>
                <Typography
                  sx={{
                    marginTop: '-30px',
                    fontSize: 14,
                    color: 'white',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '10px'
                  }}
                >
                  TRACK CIRCUIT
                </Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <Typography
                  sx={{ fontSize: 24, color: 'white', fontWeight: 'bold', marginTop: '-30px', marginRight: '10px', marginLeft: '5px' }}
                  color="text.default"
                >
                  0/0
                </Typography>
                {/* <InfoIcon sx={{  color: 'white',marginLeft: '5px'}}/> */}
                <Tooltip title="Total Track Circuit" placement='top'>
                  <div style={{ color: 'white', marginLeft: '5px', marginTop: '-30px' }}>
                    <InfoIcon sx={{ cursor: 'pointer' }} />
                  </div>
                </Tooltip>
              </Grid>
            </Grid>
          </CardContent>

          <CardContent sx={{ padding: 0, marginBottom: '-25px' }}>
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <TrackCircuitActive value={0} color="green" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #28A745, #4CAF50)', // Green gradient
                    padding: '6px 10px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(72, 239, 128, 0.4)', // Subtle green glow
                    color: 'white',
                    fontWeight: 'bold',
                    transition: "background 0.3s ease",
                    fontSize: '12px',
                    "&:hover": {
                      background: "linear-gradient(135deg, #1E7A35, #388E3C)"
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '12px', cursor: "pointer" }}>Active</Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: 'white',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFD700' }, // Gold on hover
                    }}
                   
                  /> */}
                </Box>
              </Grid>

              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <TrackCircuitInActive value={0} color="red" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #6C757D, #495057)', // Gray gradient
                    padding: '6px 12px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(108, 117, 125, 0.4)', // Subtle shadow
                    color: 'white',
                    transition: "background 0.3s ease",
                    fontWeight: 'bold',
                    fontSize: '12px',
                    "&:hover": {
                      background: "linear-gradient(135deg, #5A6268, #3E444A)", // Darker gray on hover
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '12px', color: '#D6D6D6', cursor: "pointer" }}>
                    Inactive
                  </Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: '#B0B0B0',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFFFFF' }, // White on hover
                    }}
                    
                  /> */}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Item>
      </Grid>
      {/* End Track Circuit */}
      {/* Start Point Machine  */}
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <Item sx={{ border: '2px solid #0065DB', borderRadius: '15px', background: "#e1f5fe" }}>
          <CardContent
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: '0px solid #0065DB',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #0065DB, #009FFD, #00D4FF)',
              padding: '0',
              height: '4.375rem',

            }}
          >
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'left' }}>
                <ListItemIcon sx={{ display: 'flex', paddingTop: '7px', justifyContent: 'flex-start' }}>
                  <img
                    // src="/points_Machine.png"
                    src="/switch.png"
                    alt="Point Machine"
                    style={{ color: 'white', width: '45px', height: '55px', borderRadius: '15px', background: 'white', margin: "5px" }}
                  />
                </ListItemIcon>
                <Typography
                  sx={{
                    marginTop: '-30px',
                    fontSize: 14,
                    color: 'white',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '10px'
                  }}
                >
                  POINT MACHINE
                </Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <Typography
                  sx={{ fontSize: 24, color: 'white', fontWeight: 'bold', marginTop: '-30px', marginRight: '10px', marginLeft: '5px' }}
                  color="text.default"
                >
                  0/0
                </Typography>
                {/* <InfoIcon sx={{  color: 'white',marginLeft: '5px'}}/> */}
                <Tooltip title="Total Point Machine" placement='top'>
                  <div style={{ color: 'white', marginLeft: '5px', marginTop: '-30px' }}>
                    <InfoIcon sx={{ cursor: 'pointer' }} />
                  </div>
                </Tooltip>
              </Grid>
            </Grid>
          </CardContent>

          <CardContent sx={{ padding: 0, marginBottom: '-25px' }}>
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <PointMachineActive value={0} color="green" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #28A745, #4CAF50)',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(72, 239, 128, 0.4)',
                    color: 'white',
                    fontWeight: 'bold',
                    transition: "background 0.3s ease",
                    fontSize: '12px',
                    "&:hover": {
                      background: "linear-gradient(135deg, #1E7A35, #388E3C)"
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '12px', cursor: "pointer" }}>Active</Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: 'white',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFD700' }, // Gold on hover
                    }}
                    // onClick={() => handleOpen(signalLive)}
                  /> */}
                </Box>
              </Grid>

              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <PointMachineInActive value={0} color="red" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #6C757D, #495057)',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(108, 117, 125, 0.4)',
                    color: 'white',
                    fontWeight: 'bold',
                    transition: "background 0.3s ease",
                    fontSize: '12px',
                    "&:hover": {
                      background: "linear-gradient(135deg, #5A6268, #3E444A)", // Darker gray on hover
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '12px', color: '#D6D6D6', cursor: "pointer" }}>
                    Inactive
                  </Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: '#B0B0B0',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFFFFF' }, // White on hover
                    }}
                    // onClick={() => handleOpen(signalNotLive)}
                  /> */}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Item>
      </Grid>

      {/* End Point Machine */}

      {/* Start LC Gate  */}
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <Item sx={{ border: '2px solid #00A9A9', borderRadius: '15px', background: "#e0f7fa" }}>
          <CardContent
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: '0px solid #00A9A9',
              borderRadius: '0.75rem',
              background: 'linear-gradient(135deg, #00A9A9, #00D4C6, #00FFF0)',
              padding: '0',
              height: '4.375rem',

            }}
          >
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'left' }}>
                <ListItemIcon sx={{ display: 'flex', paddingTop: '7px', justifyContent: 'flex-start' }}>
                  <img
                    src="/toll-road.png"
                    alt="LC Gate"
                    style={{ color: 'white', width: '45px', height: '55px', borderRadius: '15px', background: 'white', margin: "5px" }}
                  />
                </ListItemIcon>
                <Typography
                  sx={{
                    marginTop: '-30px',
                    fontSize: 14,
                    color: 'white',
                    fontWeight: 'bold',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '10px'
                  }}
                >
                  LC GATE
                </Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <Typography
                  sx={{ fontSize: 24, color: 'white', fontWeight: 'bold', marginTop: '-30px', marginRight: '10px', marginLeft: '5px' }}
                  color="text.default"
                >
                  0/0
                </Typography>
                {/* <InfoIcon sx={{  color: 'white',marginLeft: '5px'}}/> */}
                <Tooltip title="Total LC Gate" placement='top'>
                  <div style={{ color: 'white', marginLeft: '5px', marginTop: '-30px' }}>
                    <InfoIcon />
                  </div>
                </Tooltip>
              </Grid>
            </Grid>
          </CardContent>

          <CardContent sx={{ padding: 0, marginBottom: '-25px' }}>
            <Grid container columnSpacing={{ xs: 1, sm: 1, md: 1 }}>
              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <LCBoomBarrierActive value={0} color="green" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #28A745, #4CAF50)',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(72, 239, 128, 0.4)',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '12px',
                    transition: "background 0.3s ease",
                    "&:hover": {
                      background: "linear-gradient(135deg, #1E7A35, #388E3C)"
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '12px', cursor: "pointer" }}>Active</Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: 'white',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFD700' }, // Gold on hover
                    }}
                    // onClick={() => handleOpen(signalLive)}
                  /> */}
                </Box>
              </Grid>

              <Grid item xs={6} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <LCBoomBarrierInActive value={0} color="red" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #6C757D, #495057)',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    boxShadow: '0 2px 6px rgba(108, 117, 125, 0.4)',
                    color: 'white',
                    fontWeight: 'bold',
                    transition: "background 0.3s ease",
                    fontSize: '12px',
                    "&:hover": {
                      background: "linear-gradient(135deg, #5A6268, #3E444A)", // Darker gray on hover
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '12px', color: '#D6D6D6', cursor: "pointer" }}>
                    Inactive
                  </Typography>
                  {/* <InfoIcon
                    sx={{
                      fontSize: '16px',
                      color: '#B0B0B0',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, color 0.3s ease',
                      '&:hover': { transform: 'scale(1.2)', color: '#FFFFFF' }, // White on hover
                    }}
                    // onClick={() => handleOpen(signalNotLive)}
                  /> */}
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Item>
      </Grid>

      {/* End LC Gate */}
    </Grid>

  );


}
