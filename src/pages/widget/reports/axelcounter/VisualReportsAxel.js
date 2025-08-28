import { Card, Grid, Typography, useTheme } from '@mui/material';
import React, { Fragment } from 'react';

import LiveFeedCurrent from './LiveFeedCurrent';
import LiveRelayCurrent from './LiveFeedVoltage';

//import ChargerOutput from './LiveRelayCurrent';
  


export default function VisualReportsAxel() {
  const { palette } = useTheme();
 
  return (
    <Fragment style={{ height: '100vh' }}>
      <Card sx={{ width: '100%', height: '100%', border: '1px solid black' }}>
        <Typography variant="h5" component="h2" style={{ fontSize: '25px', fontWeight: 'bold', textAlign: 'center' }}>
          Axle Counter
        </Typography>
        <Grid container spacing={1} justifyContent="center">
          <Grid item lg={6} md={6} sm={12} xs={12}>
            <Card sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%' }}>
              <Typography variant="h5" component="h5" style={{ fontSize: '14px', fontWeight: 'bold' }}>
                Live Voltage(V)
              </Typography>
              <LiveRelayCurrent height="100%" width="100%" color={[palette.primary.dark, palette.primary.main, palette.primary.light]} />
            </Card>
          </Grid>

          <Grid item lg={6} md={6} sm={12} xs={12}>
            <Card sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%' }}>
              <Typography variant="h5" component="h5" style={{ fontSize: '14px', fontWeight: 'bold' }}>
                Live Current(mA)
              </Typography>
              <LiveFeedCurrent height="100%" width="100%" color={[palette.primary.dark, palette.primary.main, palette.primary.light]} />
            </Card>
          </Grid>

         
        </Grid>
      </Card>
     
    </Fragment>
  );
}
