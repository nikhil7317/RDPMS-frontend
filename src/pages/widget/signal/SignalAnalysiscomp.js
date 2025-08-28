import { Card, CardContent } from '@mui/material';

import React from 'react';
import Signalcomp from './Signalcomp';

// import AxleCounterAtGlance from './AxleCounterAtGlance';

function SignalAnalysiscomp() {
  return (
    <>
      {/* <Card>
        <CardContent>
          <AxleCounterAtGlance />
        </CardContent>
      </Card> */}

      <Card style={{ marginTop: '10px' }}>
        <CardContent>
          <Signalcomp />
        </CardContent>
      </Card>
    </>
  );
}

export default SignalAnalysiscomp;
