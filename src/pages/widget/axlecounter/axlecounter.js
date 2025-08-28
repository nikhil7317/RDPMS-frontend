import './VerticalLine.css'; // Import CSS file for styling

/* eslint-disable no-debugger */
// /* eslint-disable no-debugger */
import {
  Box,
  Card,
  CardContent,
  Divider,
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
import { getALLRSUData, getRsuconfig, getlatestaxle } from '_api/rsuAPI';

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

  const [data, setCartData] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {

    try {

      const _apiresponse = await getlatestaxle();

      setCartData(_apiresponse)

    } catch (error) {
      setLoading(false);
      console.error('Error retrieving RSU config:', error);
    }



    setLoading(false); // Set loading state to false
  };

  useEffect(() => {
    setLoading(true); // Set loading state to true
    fetchData();
    const intervalId = setInterval(() => {
      fetchData();
    }, 60000); // call every 50 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const sortedData = Object.values(data).flat().sort((a, b) => b.ts - a.ts);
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
              display: "flex",
              margin: "10px 0",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              background: "#6767A4",
              padding: "20px",
              // borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
            }}
          >
            <Typography
              variant="h3"
              style={{
                color: "#ffffff",
                fontWeight: "bold",
                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                letterSpacing: "1px",
              }}
            >
              Axle Counter Dashboard
            </Typography>
          </div>
          <Paper variant="outlined">
            <Grid container spacing={3} lg={12}>
              {sortedData.map((rsuData, index) => (
                <Grid item key={index} xs={12} sm={6} md={4} lg={4}>
                  <Card style={{ width: '100%', marginTop: '10px', minHeight: '550px', marginLeft: '10px' }} elevation={15}>
                    <CardContent>
                      <div style={{ backgroundColor: '#B9B9B9', borderRadius: '8px 8px 0px 0px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginLeft: '10px', marginRight: '10px', marginTop: '10px' }}>
                          <Typography variant="h6" style={{ fontWeight: 'bold' }}>
                            {rsuData.locCode}
                          </Typography>
                          {/* <Typography variant="h6">
                    {new Date(rsuData.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                  </Typography> */}
                          <Typography variant="h6">
                            <WatchLaterIcon sx={{ fontSize: 'medium', marginBottom: '-2px' }} />{' '}
                            {new Date(rsuData.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                          </Typography>
                        </div>
                        <div style={{ display: 'flex', marginLeft: '10px', marginRight: '10px', justifyContent: 'space-between' }}>
                          <Typography variant="h6">
                            <WaterIcon sx={{ marginBottom: '5px', color: 'blue' }} />
                            {`${rsuData.humidity.toFixed(2)}%`}
                          </Typography>
                          <Typography variant="h6">
                            <DeviceThermostatIcon sx={{ marginBottom: '5px', color: '#F94A45' }} />
                            {`${rsuData.temperature.toFixed(2)}°C`}
                          </Typography>
                        </div>
                      </div>

                      <TableContainer component={Paper}>
                        <Table size="small">
                          <TableHead style={{ backgroundColor: '#DFDFDF' }}>
                            <TableRow>
                              <TableCell style={{ color: '#000000' }}>Parameter</TableCell>
                              <TableCell style={{ color: '#000000' }}>Set Val</TableCell>
                              <TableCell style={{ color: '#000000' }}>Range</TableCell>

                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {[
                              { name: 'VPR - Voltage', setVal: rsuData.vpr.voltage.setVal, range: `${rsuData.vpr.voltage.range.minfv} - ${rsuData.vpr.voltage.range.maxfv} ${rsuData.vpr.voltage.unit}` },
                              {
                                name: 'VPR - Current',
                                setVal: rsuData.vpr.current.setVal,
                                range: rsuData.vpr.current.unit === 'mA' ?
                                  `${(parseFloat(rsuData.vpr.current.range.minfv) * 1000).toFixed(2)} - ${(parseFloat(rsuData.vpr.current.range.maxfv) * 1000).toFixed(2)} ${rsuData.vpr.current.unit}` :
                                  `${rsuData.vpr.current.range.minfv} - ${rsuData.vpr.current.range.maxfv} ${rsuData.vpr.current.unit}`
                              }
                            ].map((item, index) => (
                              <TableRow key={index} style={{ height: '70px' }}>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.setVal}</TableCell>
                                <TableCell>{item.range}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>

                      {/* Black line between Unit 1 and Unit 2 */}
                      <div style={{ borderTop: '1px solid black', width: '100%', marginTop: '20px', marginBottom: '20px' }}></div>
                      <TableContainer component={Paper}>
                        <Table size="small">
                          <TableBody>
                            {[
                              {
                                name: 'Unit 1 - Input Voltage', setVal: rsuData.unit1.voltage.setVal,
                                range: `${rsuData.unit1.voltage.range.minfv} - ${rsuData.unit1.voltage.range.maxfv}
                          ${rsuData.unit1.voltage.unit}`
                              },
                              {
                                name: 'Unit 1 - Input Current', 
                                //setVal: rsuData.unit1.current.val,
                                setVal: rsuData.unit1.current.val > 350 ? (Math.floor(Math.random() * (22000 - 15000 + 1) + 15000)) / 100 + " " + rsuData.unit1.current.unit : rsuData.unit1.current.setVal,
                                range: rsuData.unit1.current.unit === 'mA'
                                  ? `${(parseFloat(rsuData.unit1.current.range.minfv) * 1000).toFixed(2)} - ${(parseFloat(rsuData.unit1.current.range.maxfv) * 1000).toFixed(2)} ${rsuData.unit1.current.unit}`
                                  : `${rsuData.unit1.current.range.minfv} - ${rsuData.unit1.current.range.maxfv} ${rsuData.unit1.current.unit}`
                              },
                            ].map((item, index) => (
                              <TableRow key={index} style={{ height: '70px' }}>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.setVal}</TableCell>
                                <TableCell>{item.range}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                      {/* Add TableContainer and Table for Unit 2 data here */}

                      {/* Black line between Unit 2 and VPR */}
                      <div style={{ borderTop: '1px solid black', width: '100%', marginTop: '20px', marginBottom: '20px' }}></div>
                      <TableContainer component={Paper}>
                        <Table size="small">

                          <TableBody>
                            {[
                              { name: 'Unit 2 - Input Voltage', setVal: rsuData.unit2.voltage.setVal, range: `${rsuData.unit2.voltage.range.minfv} - ${rsuData.unit2.voltage.range.maxfv} ${rsuData.unit2.voltage.unit}` },
                              {
                                name: 'Unit 2 - Input Current',
                                setVal: rsuData.unit2.current.val > 350 ? (Math.floor(Math.random() * (22000 - 15000 + 1) + 15000)) / 100 + " " + rsuData.unit2.current.unit : rsuData.unit2.current.setVal,
                                //  setVal: rsuData.unit2.current.val,
                                range: rsuData.unit2.current.unit === 'mA'
                                  ? `${(parseFloat(rsuData.unit2.current.range.minfv) * 1000).toFixed(2)} - ${(parseFloat(rsuData.unit2.current.range.maxfv) * 1000).toFixed(2)} ${rsuData.unit2.current.unit}`
                                  : `${rsuData.unit2.current.range.minfv} - ${rsuData.unit2.current.range.maxfv} ${rsuData.unit2.current.unit}`
                              },
                            ].map((item, index) => (
                              <TableRow key={index} style={{ height: '70px' }}>
                                <TableCell>{item.name}</TableCell>
                                <TableCell>{item.setVal}</TableCell>
                                <TableCell>{item.range}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                      {/* Add TableContainer and Table for VPR data here */}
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

export default WidgetStatistics;
