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
import { getRsuid, getUserDeatils, getUserRSUData, updateUser } from '../../../_api/rsuAPI';
import { strengthColor, strengthIndicator } from 'utils/password-strength';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import AnimateButton from 'components/@extended/AnimateButton';
import CircularProgress from '@mui/material/CircularProgress';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import { Formik } from 'formik';
import IconButton from 'components/@extended/IconButton';
import React from 'react'
import Snackbar from '@mui/material/Snackbar';
import { openSnackbar } from 'store/reducers/snackbar';
import { useDispatch } from 'react-redux';
import useScriptRef from 'hooks/useScriptRef';

// import fetchData from '../../../API Response/RSU';

// material-ui

// import {getresuid} from '../../../_api/rsuAPI';




// project import









// import MuiAlert from '@mui/material/Alert';



// assets



function EditUser() {
    // const { register } = useAuth();
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const [toopen, settoOpen] = React.useState(false);
    const handleSnackbarClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbarOpen(false);
    };
    const location = useLocation();
    const receivedData = location.state?.emailValue || {};
  //  debugger;
    // console.log('receivedData', receivedData)
    const [data, setData] = useState([]);
    // const [devicersuid, setSelectedValue] = useState([]);
    const scriptedRef = useScriptRef();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [user, setUser] = useState({ firstname: '', lastname: '', phonenumber: '', devicersuid: '', section: [] })
    const [message, setMessage] = useState('');
    const [level, setLevel] = useState();
    const [showPassword, setShowPassword] = useState(false);
    const handleClickShowPassword = () => {
        setShowPassword(!showPassword);
    };
    const [loading, setLoading] = useState(false);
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

            const response = await getUserDeatils(email)
          

            if (response.status >= 200 && response.status < 300) {
                // Request was successful
                const userData = response.data;
                //  console.log(userData.user.devicersuid)
                setUser(userData.user)
            } else {
                // Request was not successful
                throw new Error('Failed to fetch user data');
            }
        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    };


    useEffect(() => {
        getUserData(receivedData)
      //  debugger;
        changePassword('');
        // Fetch data using Axios within useEffect
        const fetchData = async () => {
            try {
                const response = await getUserRSUData();
                //const response = await getRsuid()
               //  debugger;
                setData((response.rsu));
                //const response = await getRsuid()
              //  debugger;
                // setData((response));
                //console.log('response', response);
            } catch (error) {
                console.error('Error:', error.message);
            }
        }
        fetchData();
       
    }, []); // Empty dependency array to run effect only once when component mounts
    const handleSubmit = async (event, email) => {
        event.preventDefault();
        try {
            setLoading(true)
            const payload = {
                email: email,
                firstname: user.firstname,
                lastname: user.lastname,
                phonenumber: user.phonenumber,
                devicersuid: user.devicersuid,
                section : user.section
            };
            debugger;
            const response = await updateUser(payload);
          //  debugger;
            if (response.status === 200) {
                //setSnackbarMessage('User updated successfully');
                // setSnackbarOpen(true);
                setMessage(response.data.message);
                settoOpen(true);
                setTimeout(() => {
                    setLoading(false);
                    navigate('/widget/userlist');
                }, 2000); // Adjust the delay time as needed
            } else {
                // Request was not successful
                throw new Error('Failed to update user');
            }
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };

    const handleRemoveItem = (selectedValue) => {
        const updatedDevicersuid = user.devicersuid.filter((value) => value !== selectedValue);
        setUser({ ...user, devicersuid: updatedDevicersuid });
    };
    const handleToClose = () => {
        settoOpen(false)
    };
    const handleChange = (e) => {
        // Split the input string into a list by commas and remove extra spaces
        const sections = e.target.value.split(',').map(item => item.trim());
        setUser({ ...user, section: sections });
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


            <Container maxWidth="md" sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Card>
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
                                section: '',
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

                        >
                            <form onSubmit={(event) => handleSubmit(event, receivedData)}>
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
                                                name="firstname"
                                                onChange={e => setUser({ ...user, firstname: e.target.value })}
                                                //   error={Boolean(touched.firstname && errors.firstname)}
                                                autoComplete
                                            />
                                           
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="lastname-signup">Last Name*</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                //   error={Boolean(touched.lastname && errors.lastname)}
                                                id="lastname"
                                                type="lastname"
                                                value={user.lastname}
                                                name="lastname"
                                                //   onBlur={handleBlur}
                                                onChange={e => setUser({ ...user, lastname: e.target.value })}
                                                placeholder="Last Name"
                                                inputProps={{}}
                                            />
                                  
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="company-signup">Phone No</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                //   error={Boolean(touched.phonenumber && errors.phonenumber)}
                                                id="phonenumber"
                                                value={user.phonenumber}
                                                name="phonenumber"
                                                //   onBlur={handleBlur}
                                                onChange={e => setUser({ ...user, phonenumber: e.target.value })}
                                                placeholder="Enter Mobile Number...."
                                                inputProps={{}}
                                            />
                                 
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6} >
                                        <Stack spacing={1}>


                                            <InputLabel htmlFor="company-signup">Division</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                //   error={Boolean(touched.division && errors.division)}
                                                // id="phonenumber"
                                                value={user.division}
                                                name="phonenumber"
                                                //   onBlur={handleBlur}
                                                // onChange={handleInput}
                                                placeholder="Enter Division...."
                                                inputProps={{}}
                                                disabled
                                            />

                                            {/* {touched.division && errors.division && (
                          <FormHelperText error id="helper-text-company-signup">
                            {errors.division}
                          </FormHelperText>
                        )} */}
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="company-signup">Station</InputLabel>
                                            <OutlinedInput
                                                fullWidth

                                                value={user.station}
                                                name="station"

                                                placeholder="Enter Station...."
                                                inputProps={{}}
                                                disabled
                                            />

                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
      <Stack spacing={1}>
        <InputLabel htmlFor="company-signup">Section*</InputLabel>
        <OutlinedInput
          fullWidth
          id="section"
          type="text"
          value={Array.isArray(user.section) ? user.section.join(', ') : ''}
          placeholder="Enter sections separated by commas"
          name="section"
          onChange={handleChange}
        />
      </Stack>
    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="email-signup">Email Address*</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                //   error={Boolean(touched.email && errors.email)}
                                                id="email"
                                                type="email"
                                                name="email"
                                                //   onBlur={handleBlur}
                                                // onChange={handleInput}
                                                placeholder="Enter Email Address.."
                                                inputProps={{}}
                                                value={user.email}
                                                disabled
                                            />

                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6} >
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="company-signup">Role</InputLabel>
                                            <OutlinedInput
                                                fullWidth

                                                value={user.roles}
                                                name="role"
                                                //   onBlur={handleBlur}
                                                // onChange={handleInput}
                                                placeholder="Enter Station...."
                                                inputProps={{}}
                                                disabled
                                            />

                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Stack spacing={1}>
                                            <FormControl fullWidth>
                                                <InputLabel id="demo-simple-select-helper">
                                                    Select Location
                                                </InputLabel>
                                                <Select
                                                    renderValue={(selected) => selected.join(', ')}
                                                    value={user.devicersuid}
                                                    MenuProps={MenuProps}
                                                    name="devicersuid"
                                                    onChange={(e) => {
                                                        const selectedValue = e.target.value;
                                                        const updatedDevicersuid = user.devicersuid.includes(selectedValue)
                                                            ? user.devicersuid.filter((value) => value !== selectedValue)
                                                            : [...user.devicersuid, selectedValue];

                                                        setUser({ ...user, devicersuid: updatedDevicersuid });
                                                    }}
                                                >
                                                    {data.map((item) => (
                                                        <MenuItem key={item.rsuid} value={item.rsuid}>
                                                            <span style={{ fontWeight: user.devicersuid.includes(item.rsuid) ? 'bold' : 'normal' }}>
                                                            {item.name+" ("+item.rsuid+")"}
                                                            </span>
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>

                                        </Stack>
                                    </Grid>
                                    {/* <Grid item xs={12}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="email-signup">Email Address*</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                //   error={Boolean(touched.email && errors.email)}
                                                id="email"
                                                type="email"
                                                name="email"
                                                //   onBlur={handleBlur}
                                                // onChange={handleInput}
                                                placeholder="Enter Email Address.."
                                                inputProps={{}}
                                                value={user.email}
                                                disabled
                                            />

                                        </Stack>
                                    </Grid> */}


                                    <Grid item xs={12}>
                                        {loading ? (
                                            // Render loading GIF or spinner here
                                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
                                                <CircularProgress />
                                            </div>
                                        ) : (
                                            <AnimateButton>
                                                <Button disableElevation fullWidth size="large" type="submit" variant="contained" color="primary">
                                                    Save
                                                </Button>
                                            </AnimateButton>
                                        )}

                                    </Grid>
                                </Grid>
                            </form>
                        </Formik>
                    </CardContent>

                </Card>
            </Container>
        </>
    )
}

export default EditUser
