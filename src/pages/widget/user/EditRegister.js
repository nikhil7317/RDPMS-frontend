import * as Yup from 'yup';

import {
Box,
Button,
Card,
CardContent,
Checkbox,
Container,
FormControl,
FormHelperText,
Grid,
InputAdornment,
InputLabel,
ListItemText,
MenuItem,
OutlinedInput,
Select,
Stack,
Typography,
} from '@mui/material';
import { EyeInvisibleOutlined, EyeOutlined } from '@ant-design/icons';
import { getDivision, getRole, getRsuid, getStation } from '../../../_api/rsuAPI';
import { strengthColor, strengthIndicator } from 'utils/password-strength';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import AnimateButton from 'components/@extended/AnimateButton';
import { Formik } from 'formik';
import IconButton from 'components/@extended/IconButton';
import axios from 'utils/axios.js';
import { openSnackbar } from 'store/reducers/snackbar';
import useAuth from 'hooks/useAuth';
import { useDispatch } from 'react-redux';
import useScriptRef from 'hooks/useScriptRef';

// import fetchData from '../../../API Response/RSU';

// material-ui

// import {getresuid} from '../../../_api/rsuAPI';




// project import








// import axiosInstance from "utils/axios"

// assets




// ============================|| AWS CONGNITO - REGISTER ||============================ //

const Register = () => {

  // const [useredit, setuseredit] = useState({ firstname: '', lastname: '', phonenumber: '', rsuid: '' })
  const { register } = useAuth();
  const location = useLocation();
  const receivedData = location.state?.email || {};
  // console.log('receivedData', receivedData)
  const [data, setData] = useState([]);
  const [devicersuid, setSelectedValue] = useState([]);
  const scriptedRef = useScriptRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState({firstname:'',lastname:'',phonenumber:'',devicersuid:''})

  const [level, setLevel] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };
  const changePassword = (value) => {
    const temp = strengthIndicator(value);
    setLevel(strengthColor(temp));
  };
  // styles & constant
  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP
      }
    }
  };

  const getUserData = async (email) => {
    try {
      
      const response = await axios.post('/user/getuser', {
        email: email,
      });
      if (response.status >= 200 && response.status < 300) {
        // Request was successful
        const userData = response.data;

        setUser(userData.user)
      } else {
        // Request was not successful
        throw new Error('Failed to fetch user data');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };
  // getUserData(receivedData);
  useEffect(() => {
    getUserData(receivedData)
  }, [])
  useEffect(() => {
    changePassword('');
    // fetchData();
  }, []);
  useEffect(() => {
    // Fetch data using Axios within useEffect
    const fetchData = async () => {
      try {
        const response = await getRsuid()
        setData((response));
        console.log('response', response);
      } catch (error) {
        console.error('Error:', error.message);
      }
    }
    fetchData();
  }, []); // Empty dependency array to run effect only once when component mounts


  // const handleInput=(e)=>{
  //   setuseredit({...useredit,[e.target.name]:e.target.value})
  // }

  return (
    <>
      <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Card>
          {/* <p>{receivedData.firstname}</p> */}
          <CardContent>
            <Formik
              initialValues={{
                firstname: '',
                lastname: '',
                email: '',
                division: '',
                password: '',
                station: '',
                roles: '',
                devicersuid: '',
                phonenumber: '',
                submit: null
              }}
              validationSchema={Yup.object().shape({
                firstname: Yup.string().max(255).required('First Name is required'),
                lastname: Yup.string().max(255).required('Last Name is required'),
                email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
                password: Yup.string().max(255).required('Password is required'),
                phonenumber: Yup.string().max(10).required('phone number must be a ten letter')
              })}
              onSubmit={async (values, { setErrors, setStatus, setSubmitting }) => {
                try {
                  await register(values.firstname, values.lastname, values.phonenumber, values.devicersuid)
                  if (scriptedRef.current) {
                    setStatus({ success: true });
                    setSubmitting(false);
                    dispatch(
                      openSnackbar({
                        open: true,
                        message: 'Your registration has been successfully completed.',
                        variant: 'alert',
                        alert: {
                          color: 'success'
                        },
                        close: false
                      })
                    );

                    setTimeout(() => {
                      navigate('/widget/register', { replace: true });
                    }, 1500);
                  }
                } catch (err) {
                  console.error(err);
                  if (scriptedRef.current) {
                    setStatus({ success: false });
                    setErrors({ submit: err.message });
                    setSubmitting(false);
                  }
                }
              }}
            >
              {({ errors, handleBlur, handleSubmit, handleChange, isSubmitting, touched, values }) => (
                <form noValidate onSubmit={handleSubmit}>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="firstname-signup">First Name*</InputLabel>
                        <OutlinedInput
                          // id="firstname-login"
                          id="firstname"
                          type="firstname"
                          value={user.firstname}
                          placeholder="First Name"
                          fullWidth
                          // onChange={handleInput}
                          error={Boolean(touched.firstname && errors.firstname)}
                          autoComplete
                        />
                        {touched.firstname && errors.firstname && (
                          <FormHelperText error id="helper-text-firstname-signup">
                            {errors.firstname}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="lastname-signup">Last Name*</InputLabel>
                        <OutlinedInput
                          fullWidth
                          error={Boolean(touched.lastname && errors.lastname)}
                          id="lastname"
                          type="lastname"
                          value={user.lastname}
                          name="lastname"
                          onBlur={handleBlur}
                          // onChange={handleInput}
                          placeholder="Last Name"
                          inputProps={{}}
                        />
                        {touched.lastname && errors.lastname && (
                          <FormHelperText error id="helper-text-lastname-signup">
                            {errors.lastname}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="company-signup">Phone No</InputLabel>
                        <OutlinedInput
                          fullWidth
                          error={Boolean(touched.phonenumber && errors.phonenumber)}
                          id="phonenumber"
                          value={user.phonenumber}
                          name="phonenumber"
                          onBlur={handleBlur}
                          // onChange={handleInput}
                          placeholder="Enter Mobile Number...."
                          inputProps={{}}
                        />
                        {touched.phonenumber && errors.phonenumber && (
                          <FormHelperText error id="helper-text-company-signup">
                            {errors.phonenumber}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={6} >
                      <Stack spacing={1}>


                        <InputLabel htmlFor="company-signup">Division</InputLabel>
                        <OutlinedInput
                          fullWidth
                          error={Boolean(touched.division && errors.division)}
                          // id="phonenumber"
                          value={user.division}
                          name="phonenumber"
                          onBlur={handleBlur}
                          // onChange={handleInput}
                          placeholder="Enter Division...."
                          inputProps={{}}
                          disabled
                        />

                        {touched.division && errors.division && (
                          <FormHelperText error id="helper-text-company-signup">
                            {errors.division}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="company-signup">Station</InputLabel>
                        <OutlinedInput
                          fullWidth
                          error={Boolean(touched.station && errors.station)}
                          // id="phonenumber"
                          value={user.station}
                          name="station"
                          onBlur={handleBlur}
                          // onChange={handleInput}
                          placeholder="Enter Station...."
                          inputProps={{}}
                          disabled
                        />
                        {touched.station && errors.station && (
                          <FormHelperText error id="helper-text-company-signup">
                            {errors.station}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>

                    <Grid item xs={12} md={6} >
                      <Stack spacing={1}>
                        <InputLabel htmlFor="company-signup">Role</InputLabel>
                        <OutlinedInput
                          fullWidth
                          error={Boolean(touched.role && errors.role)}
                          // id="phonenumber"
                          value={user.roles}
                          name="role"
                          onBlur={handleBlur}
                          // onChange={handleInput}
                          placeholder="Enter Station...."
                          inputProps={{}}
                          disabled
                        />
                        {touched.roles && errors.roles && (
                          <FormHelperText error id="helper-text-company-signup">
                            {errors.roles}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12}>
                      <Stack spacing={1}>
                        <FormControl fullWidth>
                          <InputLabel id="demo-simple-select-helper">
                            Select Resuid
                          </InputLabel>
                          <Select
                            renderValue={(selected) => selected.join(', ')}
                            value={user.devicersuid}
                            MenuProps={MenuProps}
                            name="devicersuid"
                            onChange={(e) => setSelectedValue(e.target.value)}
                          // onChange={handleInput}

                          >
                            {data.map((item) => (
                              <MenuItem key={item.id} value={item.id}>
                                {/* <Checkbox checked={devicersuid.indexOf(item) > -1} /> */}
                                <Checkbox checked={user.devicersuid && user.devicersuid.indexOf(item) > -1} />
                                <ListItemText primary={item} />
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        {touched.devicersuid && errors.devicersuid && (
                          <FormHelperText error id="helper-text-company-signup">
                            {errors.devicersuid}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid item xs={12}>
                      <Stack spacing={1}>
                        <InputLabel htmlFor="email-signup">Email Address*</InputLabel>
                        <OutlinedInput
                          fullWidth
                          error={Boolean(touched.email && errors.email)}
                          id="email"
                          type="email"
                          name="email"
                          onBlur={handleBlur}
                          // onChange={handleInput}
                          placeholder="Enter Emailaddress*.."
                          inputProps={{}}
                          value={user.email}
                          disabled
                        />
                        {touched.email && errors.email && (
                          <FormHelperText error id="helper-text-email-signup">
                            {errors.email}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>


                    {errors.submit && (
                      <Grid item xs={12}>
                        <FormHelperText error>{errors.submit}</FormHelperText>
                      </Grid>
                    )}
                    <Grid item xs={12}>
                      <AnimateButton>
                        <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
                          Edit Account
                        </Button>
                      </AnimateButton>
                    </Grid>
                  </Grid>
                </form>
              )}
            </Formik>
          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default Register;
