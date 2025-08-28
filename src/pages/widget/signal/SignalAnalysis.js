import { Card, CardContent } from '@mui/material';

import React from 'react';
import SignalCheck from './SignalCheck';

// import AxleCounterAtGlance from './AxleCounterAtGlance';

function SignalAnalysis() {
  return (
    <>
      {/* <Card>
        <CardContent>
          <AxleCounterAtGlance />
        </CardContent>
      </Card> */}

      <Card style={{ marginTop: '10px' }}>
        <CardContent>
          <SignalCheck />
        </CardContent>
      </Card>
    </>
  );
}

export default SignalAnalysis;
