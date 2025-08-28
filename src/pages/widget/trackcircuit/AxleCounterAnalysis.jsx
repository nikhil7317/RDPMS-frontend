import { Card, CardContent } from '@mui/material';

import AxleCounterCheck from './axleCounterCheck';
import React from 'react';

// import AxleCounterAtGlance from './AxleCounterAtGlance';

function AxleCounterAnalysis() {
  return (
    <>
      {/* <Card>
        <CardContent>
          <AxleCounterAtGlance />
        </CardContent>
      </Card> */}

      <Card style={{ marginTop: '10px' }}>
        <CardContent>
          <AxleCounterCheck />
        </CardContent>
      </Card>
    </>
  );
}

export default AxleCounterAnalysis;
