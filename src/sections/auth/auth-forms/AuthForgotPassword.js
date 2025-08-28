import React, { useState } from 'react';
import { Button, Grid, InputLabel, OutlinedInput, Stack, Box,IconButton } from '@mui/material';
import AnimateButton from 'components/@extended/AnimateButton';
// import { openSnackbar } from 'store/reducers/snackbar';
// import axios from 'axios';
import useAuth from 'hooks/useAuth';
import { useNavigate } from 'react-router';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';

import CloseIcon from '@mui/icons-material/Close';
const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [toopen, settoOpen] = React.useState(false);
  const { resetPassword, verifyOtp, forgetPassword } = useAuth();
  const navigate = useNavigate();



  const handleForgotPassword = async () => {
    setLoading(true);
    
    try {
      const response = await resetPassword(email);
     
      setMessage(response.data.message);
      settoOpen(true);
      setOtpSent(true); // Enable OTP field and verify button after OTP sent successfully

    } catch (error) {
      setMessage(error.response);
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    try {
      const response = await verifyOtp(email, otp);
      debugger;
      setMessage(response.data.message);
      settoOpen(true);
      if(response.data.responseCode === 200)
            setOtpVerified(true); 
    } catch (error) {
      setMessage(error.response);
    }
    setLoading(false);
  };

  const handleResetPassword = async () => {

    setLoading(true);
    try {
      const response = await forgetPassword(email, password);
      setMessage(response.message);
      navigate('/login')
    } catch (error) {
      setMessage(error.response);
    }
    setLoading(false);
  };


  const handleToClose = () => {
    settoOpen(false)
  };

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
    <Box>
          <Snackbar
        open={toopen}
        autoHideDuration={3000}
        onClose={handleToClose}
        message={message}
        action={action}
        severity="success"
        variant="filled"

      />
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="email-forgot">Email Address</InputLabel>
            <OutlinedInput
              fullWidth
              id="email-forgot"
              type="email"
              value={email}
              name="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              inputProps={{}}
            />

          </Stack>
        </Grid>

        <Grid item xs={12} sx={{ marginTop: '5px' }}>
          {!otpSent ? (
            loading ? (
              // Render loading GIF or spinner here
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <CircularProgress />
              </div>
            ) : (
              <AnimateButton>
                <Button disableElevation disabled={loading} fullWidth size="large" type="submit" variant="contained" color="primary" onClick={handleForgotPassword}>
                  Send OTP
                </Button>
              </AnimateButton>
            )
          ) : null}
        </Grid>
      </Grid>
      {!otpVerified ? (
  otpSent && (
    <>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="otp">Enter OTP</InputLabel>
            <OutlinedInput
              fullWidth
              id="otp"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              name="otp"
              placeholder="Enter OTP"
              inputProps={{}}
            />
          </Stack>
        </Grid>

        <Grid item xs={12}>
          {loading ? (
            // Render loading GIF or spinner here
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <CircularProgress />
            </div>
          ) : (
            <AnimateButton>
              <Button
                disableElevation
                disabled={loading}
                fullWidth
                size="large"
                type="submit"
                variant="contained"
                color="primary"
                onClick={handleVerifyOtp}
              >
                Verify OTP
              </Button>
            </AnimateButton>
          )}
        </Grid>
      </Grid>
    </>
  )
) : null}


      {otpVerified && (
        <>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Stack spacing={1}>
                <InputLabel htmlFor="otp">Enter New Password
                </InputLabel>
                <OutlinedInput
                  fullWidth
                  id="new-password"
                  type="password"
                  value={password} onChange={(e) => setNewPassword(e.target.value)}
                  name="password"
                  placeholder="Enter New Password"
                  inputProps={{}}

                />

              </Stack>
            </Grid>

            <Grid item xs={12}>
              <AnimateButton>
                <Button disableElevation fullWidth size="large" type="submit" variant="contained" color="primary"
                  onClick={handleResetPassword} disabled={loading} >
                  Reset Password
                </Button>
              </AnimateButton>
            </Grid>
          </Grid>

        </>
      )}

      {/* {message && <p style={{ color: 'green', fontsize: '10px', marginTop: '10px', textAlign: 'center' }}>{message}</p>} */}


    </Box>
  );
};

export default ForgotPassword;
