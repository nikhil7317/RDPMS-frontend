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
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import CircularProgress from '@mui/material/CircularProgress';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import WaterIcon from '@mui/icons-material/Water';
import { getlatestsignal } from '_api/rsuAPI';

const SignalGlance = () => {
  const traficLight = [
    { color: '#FFFF00' },
    { color: 'green' },
    { color: 'yellow' },
    { color: 'red' },
  ];

  const [data, setCartData] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await getlatestsignal();
      setCartData(response);
    } catch (error) {
      console.error('Error retrieving RSU config:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchData();
    const intervalId = setInterval(fetchData, 10_000);
    return () => clearInterval(intervalId);
  }, []);

  const sortedData = Object.values(data)
    .flat()
    .filter(
      (d) =>
        d.signals &&
        d.currentSignals &&
        d.relaySignals && // ensure nested objects exist
        typeof d.ts === 'number' // basic validation
    )
    .sort((a, b) => b.ts - a.ts);

  const safe = (v) => String(v ?? '0.00').toUpperCase();

  return (
    <>
      {loading ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh',
          }}
        >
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
              borderTopRightRadius: '10px',
            }}
          >
            <div
              style={{
                display: 'flex',
                margin: '5px',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
              }}
            >
              <Typography variant="h3">Signal</Typography>
              <div style={{ textAlign: 'center', flex: '1' }}>
                <Typography variant="h3">Dashboard</Typography>
              </div>
            </div>
          </div>

          <Paper variant="outlined">
            <Grid container spacing={2} lg={12}>
              {sortedData.map((rsuData, index) => {
                let activeSignal = [];
                if (
                  parseFloat(rsuData.currentSignals?.HHGE ?? 0) > 70 ||
                  parseFloat(rsuData.signals?.HHGE ?? 0) > 70
                ) {
                  activeSignal.push('#FFFF00', 'yellow');
                } else if (
                  parseFloat(rsuData.currentSignals?.RGE ?? 0) > 70 ||
                  parseFloat(rsuData.signals?.RGE ?? 0) > 70
                ) {
                  activeSignal.push('red');
                } else if (
                  parseFloat(rsuData.currentSignals?.HGE ?? 0) > 70 ||
                  parseFloat(rsuData.signals?.HGE ?? 0) > 70
                ) {
                  activeSignal.push('yellow');
                } else if (
                  parseFloat(rsuData.currentSignals?.DGE ?? 0) > 70 ||
                  parseFloat(rsuData.signals?.DGE ?? 0) > 70
                ) {
                  activeSignal.push('green');
                }

                return (
                  <Grid item key={index} xs={12} sm={6} md={6} lg={6}>
                    <Card
                      style={{
                        width: '100%',
                        marginTop: '5px',
                        minHeight: '200px',
                      }}
                      elevation={5}
                    >
                      <CardContent>
                        <div
                          style={{
                            backgroundColor: '#B9B9B9',
                            borderRadius: '8px 8px 0 0',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              marginLeft: 10,
                              marginRight: 10,
                              marginTop: 10,
                            }}
                          >
                            <Typography variant="h6" style={{ fontWeight: 'bold' }}>
                              {rsuData.locCode}
                            </Typography>
                            <Typography variant="h6">
                              <WatchLaterIcon
                                sx={{ fontSize: 'medium', marginBottom: '-2px' }}
                              />{' '}
                              {new Date(rsuData.ts).toLocaleString('en-IN', {
                                timeZone: 'Asia/Kolkata',
                              }) || 'N/A'}
                            </Typography>
                          </div>

                          <div
                            style={{
                              display: 'flex',
                              marginLeft: 10,
                              marginRight: 10,
                              justifyContent: 'space-between',
                            }}
                          >
                            <Typography variant="h6">
                              <WaterIcon
                                sx={{ marginBottom: '5px', color: 'blue' }}
                              />
                              {`${Number(rsuData.humidity ?? 0).toFixed(2)}%`}
                            </Typography>
                            <Typography variant="h6">
                              <DeviceThermostatIcon
                                sx={{ marginBottom: '5px', color: '#F94A45' }}
                              />
                              {`${Number(rsuData.temperature ?? 0).toFixed(2)}°C`}
                            </Typography>
                          </div>
                        </div>

                        <TableContainer component={Paper}>
                          <Table size="small">
                            <TableHead style={{ backgroundColor: '#DFDFDF' }}>
                              <TableRow>
                                <TableCell align="center">Light</TableCell>
                                <TableCell align="center">R</TableCell>
                                <TableCell align="center">Y</TableCell>
                                <TableCell align="center">G</TableCell>
                                <TableCell align="center">YY</TableCell>
                              </TableRow>
                            </TableHead>

                            <TableBody>
                              {/* Signal Voltage */}
                              {[
                                {
                                  name: 'Signal Voltage',
                                  rge: parseFloat(rsuData.signals?.RGE ?? 0) < 30 ? '0.00' : rsuData.signals?.RGE ?? '0.00',
                                  hge: parseFloat(rsuData.signals?.HGE ?? 0) < 30 ? '0.00' : rsuData.signals?.HGE ?? '0.00',
                                  dge: parseFloat(rsuData.signals?.DGE ?? 0) < 30 ? '0.00' : rsuData.signals?.DGE ?? '0.00',
                                  hhge: parseFloat(rsuData.signals?.HHGE ?? 0) < 30 ? '0.00' : rsuData.signals?.HHGE ?? '0.00',
                                },
                              ].map((row, idx) => (
                                <TableRow
                                  key={`sig-v-${idx}`}
                                  style={{ height: 70, borderLeft: '2px solid black' }}
                                >
                                  <TableCell>{row.name}</TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.rge)}</span>
                                    <br />RGE
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.hge)}</span>
                                    <br />HGE
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.dge)}</span>
                                    <br />DGE
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.hhge)}</span>
                                    <br />HHGE
                                  </TableCell>
                                </TableRow>
                              ))}

                              {/* Signal Current */}
                              {[
                                {
                                  name: 'Signal Current',
                                  rge: parseFloat(rsuData.currentSignals?.RGE ?? 0) < 30 ? '0.00' : rsuData.currentSignals?.RGE ?? '0.00',
                                  hge: parseFloat(rsuData.currentSignals?.HGE ?? 0) < 30 ? '0.00' : rsuData.currentSignals?.HGE ?? '0.00',
                                  dge: parseFloat(rsuData.currentSignals?.DGE ?? 0) < 30 ? '0.00' : rsuData.currentSignals?.DGE ?? '0.00',
                                  hhge: parseFloat(rsuData.currentSignals?.HHGE ?? 0) < 30 ? '0.00' : rsuData.currentSignals?.HHGE ?? '0.00',
                                },
                              ].map((row, idx) => (
                                <TableRow
                                  key={`sig-c-${idx}`}
                                  style={{ height: 70, borderLeft: '2px solid black' }}
                                >
                                  <TableCell>{row.name}</TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.rge)}</span>
                                    <br />RGE
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.hge)}</span>
                                    <br />HGE
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.dge)}</span>
                                    <br />DGE
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.hhge)}</span>
                                    <br />HHGE
                                  </TableCell>
                                </TableRow>
                              ))}

                              {/* Relay Voltage */}
                              {[
                                {
                                  name: 'Relay Voltage',
                                  rge: parseFloat(rsuData.relaySignals?.RGE ?? 0) < 20 ? '0.00' : rsuData.relaySignals?.RGE ?? '0.00',
                                  hge: parseFloat(rsuData.relaySignals?.HPR ?? 0) < 20 ? '0.00' : rsuData.relaySignals?.HPR ?? '0.00',
                                  dge: parseFloat(rsuData.relaySignals?.DPR ?? 0) < 20 ? '0.00' : rsuData.relaySignals?.DPR ?? '0.00',
                                  hhge: parseFloat(rsuData.relaySignals?.HHPR ?? 0) < 20 ? '0.00' : rsuData.relaySignals?.HHPR ?? '0.00',
                                },
                              ].map((row, idx) => (
                                <TableRow
                                  key={`rel-v-${idx}`}
                                  style={{ height: 70, borderLeft: '2px solid black' }}
                                >
                                  <TableCell>{row.name}</TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.rge)}</span>
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.hge)}</span>
                                    <br />HPR
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.dge)}</span>
                                    <br />DPR
                                  </TableCell>
                                  <TableCell>
                                    <span style={{ color: 'blue' }}>{safe(row.hhge)}</span>
                                    <br />HHPR
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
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

export default SignalGlance;