import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

// import fetchData from '../../../API Response/RSU';

// material-ui
import {

    Box,
    Button,
    FormControl,
    FormHelperText,
    Grid,
    Card, CardContent, Container,
    InputAdornment,
    InputLabel,
    OutlinedInput,
    Stack,
    Typography,
    MenuItem,
    Select,
    Checkbox,
    ListItemText,
} from '@mui/material';
// import {getresuid} from '../../../_api/rsuAPI';
import * as Yup from 'yup';
import { Formik } from 'formik';
import axios from 'utils/axios';

// project import
import useAuth from 'hooks/useAuth';
import useScriptRef from 'hooks/useScriptRef';
import IconButton from 'components/@extended/IconButton';
import AnimateButton from 'components/@extended/AnimateButton';
import { strengthColor, strengthIndicator } from 'utils/password-strength';
import { openSnackbar } from 'store/reducers/snackbar';
import { getDivision, getRsuid, getStation, getRole } from '../../../_api/rsuAPI';

// import axiosInstance from "utils/axios"

// assets
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';


// ============================|| AWS CONGNITO - REGISTER ||============================ //

const Register = () => {
    const { register } = useAuth();
    const [firstname, setfirstname] = useState('');
    const [lastname, setlastname] = useState('');
    const [phonenumber, setphonenumber] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const [confirmpassword, setconfirmpassword] = useState('');
    const [data, setData] = useState([]);
    const [devicersuid, setSelectedValue] = useState([]);
    const [role, setrole] = useState([]);
    const [roles, setroles] = useState([]);
    const [divisions, setDivision] = useState([]);
    const [division, setSelectedDivision] = useState('');
    const [databasedonDivisionno, setdatabasedonDivisionno] = useState([]);
    const [station, setSelecteddatabaseddivisionno] = useState([]);
    const scriptedRef = useScriptRef();
    const dispatch = useDispatch();
    const navigate = useNavigate();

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


    useEffect(() => {
        changePassword('');
        // fetchData();
    }, []);
    useEffect(() => {
        //   // Fetch data using Axios within useEffect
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

    useEffect(() => {
        //   // Fetch data using Axios within useEffect
        const fetchDivision = async () => {
            try {
                const response = await getDivision();
                setDivision(response.data);
                // debugger;
                console.log(response.data);
            } catch (error) {
                console.error('Error:', error.message);
            }
        }
        fetchDivision();
    }, []); // Empty dependency array to run effect only once when component mounts
    // Helper function for creating a timeout
    // const timeout = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error('Server not responding')), ms));
    useEffect(() => {
        //   // Fetch data using Axios within useEffect
        const fetchRole = async () => {

            try {
                const roles = await getRole();
                setrole(roles.data);

            } catch (error) {
                console.error('Error:', error.message);
            }
        }
        fetchRole();
    }, []); // Empty dependency array to run effect only once when component mounts


    const handledivisionChange = async (event) => {
        const division = event.target.value;
        setSelectedDivision(division);
        try {
          
            const data = await getStation(division);
            setdatabasedonDivisionno(data);
        }
        catch (error) {
            console.error('Error:', error.message);

        }
    }
    const userRole = JSON.parse(localStorage.getItem('user')).roles[0];

    const handleSubmit = async () => {
        try {
           
            const response = await axios.post('/user/adduser', {
                firstname, lastname, phonenumber, email, setSelectedDivision, setdatabasedonDivisionno, setSelectedValue, roles, password
            })
            console.log(response.data);
            alert("Registration Successfully!....")

        }
        catch (err) {
            console.log(err);
        };
    }
    return (
        <>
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
                                confirmpassword: '',
                                station: '',
                                roles: '',
                                deviceresuid: '',
                                phonenumber: '',
                                submit: null
                            }}
                        //   validationSchema={Yup.object().shape({
                        //     firstname: Yup.string().max(255).required('First Name is required'),
                        //     lastname: Yup.string().max(255).required('Last Name is required'),
                        //     email: Yup.string().email('Must be a valid email').max(255).required('Email is required'),
                        //     password: Yup.string().max(255).required('Password is required'),
                        //     confirmpassword: Yup.string()
                        //     .oneOf([Yup.ref('password'), null], 'Passwords must match')
                        //     .required('Confirm Password is required'),
                        //     phonenumber:Yup.string().max(10).required('phone number must be a ten letter')
                        //   })}
                        //   onSubmit={async (values, { setErrors, setStatus, setSubmitting,resetForm }) => {
                        //     try {
                        //       if (values.password !== values.confirmpassword) {
                        //         setErrors({
                        //           password: 'Passwords do not match',
                        //           confirmpassword: 'ConfirmPasswords do not match',
                        //         });
                        //         setSubmitting(false);
                        //         return;
                        //       }
                        //       await register(values.firstname, values.lastname, values.phonenumber, station, division, roles, devicersuid, values.email, values.password);

                        //       if (scriptedRef.current) {
                        //         setStatus({ success: true });

                        //         setSubmitting(false);
                        //         dispatch(
                        //           openSnackbar({
                        //             open: true,
                        //             message: 'Your registration has been successfully completed.',
                        //             variant: 'alert',
                        //             alert: {
                        //               color: 'success'
                        //             },
                        //             close: false
                        //           })
                        //         );
                        //         resetForm();
                        //          setTimeout(() => {
                        //           navigate('/widget/register', { replace: true });
                        //         }, 1500);


                        //       }
                        //     } catch (err) {
                        //       console.error(err);
                        //       if (scriptedRef.current) {
                        //         setStatus({ success: false });
                        //         setErrors({ submit: err.message });
                        //         setSubmitting(false);
                        //       }
                        //     }
                        //   }}
                        >

                            <form noValidate onSubmit={handleSubmit}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="firstname-signup">First Name*</InputLabel>
                                            <OutlinedInput
                                                id="firstname-login"
                                                type="firstname"
                                                // value={values.firstname}
                                                name="firstname"
                                                // onBlur={handleBlur}
                                                onChange={(e) => setfirstname(e.target.value)}
                                                placeholder="First Name"
                                                fullWidth
                                                // error={Boolean(touched.firstname && errors.firstname)}
                                                // autocomplete="off"
                                            />
                                            {/* {touched.firstname && errors.firstname && (
                                                <FormHelperText error id="helper-text-firstname-signup">
                                                    {errors.firstname}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="lastname-signup">Last Name*</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                // error={Boolean(touched.lastname && errors.lastname)}
                                                id="lastname-signup"
                                                type="lastname"
                                                // value={values.lastname}
                                                name="lastname"
                                                // onBlur={handleBlur}
                                                onChange={(e) => setlastname(e.target.value)}
                                                placeholder="Last Name"
                                                inputProps={{}}
                                            />
                                            {/* {touched.lastname && errors.lastname && (
                                                <FormHelperText error id="helper-text-lastname-signup">
                                                    {errors.lastname}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="company-signup">Mobile Number</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                // error={Boolean(touched.phonenumber && errors.phonenumber)}
                                                // id="company-signup"
                                                // value={values.phonenumber}
                                                name="phonenumber"
                                                // onBlur={handleBlur}
                                                onChange={(e) => setphonenumber(e.target.value)}
                                                placeholder="Enter Mobile Number...."
                                                inputProps={{}}
                                            />
                                            {/* {touched.phonenumber && errors.phonenumber && (
                                                <FormHelperText error id="helper-text-company-signup">
                                                    {errors.phonenumber}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="email-signup">Email Address*</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                // error={Boolean(touched.email && errors.email)}
                                                id="email-login"
                                                type="email"
                                                // value={values.email}
                                                name="email"
                                                // onBlur={handleBlur}
                                                onChange={(e) => setemail(e.target.value)}
                                                placeholder="Enter Emailaddress*.."
                                                inputProps={{}}
                                            />
                                            {/* {touched.email && errors.email && (
                                                <FormHelperText error id="helper-text-email-signup">
                                                    {errors.email}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6} >
                                        <Stack spacing={1}>
                                            <FormControl fullWidth>

                                                <InputLabel id="demo-simple-select-helper">
                                                    Select Division
                                                </InputLabel>
                                                <Select
                                                    name="division"
                                                    // value={division}
                                                    onChange={(e) => handledivisionChange(e)}
                                                >
                                                    {divisions.map((item) => (
                                                        <MenuItem key={item.divisionno} value={item.divisionno}>

                                                            {item.divisionName}
                                                        </MenuItem>
                                                    ))}
                                                </Select>

                                            </FormControl>

                                            {/* {touched.division && errors.division && (
                                                <FormHelperText error id="helper-text-company-signup">
                                                    {errors.division}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            {/* <InputLabel htmlFor="company-signup">Station</InputLabel> */}
                                            <FormControl fullWidth>

                                                <InputLabel id="demo-simple-select-helper">
                                                    Select Station
                                                </InputLabel>
                                                <Select multiple
                                                    // labelId="demo-simple-select-label"
                                                    // id="demo-simple-select"
                                                    // label="Select Your Resuid*"
                                                    labelId="demo-simple-select-helper"

                                                    name="station"
                                                    onChange={(e) => setSelecteddatabaseddivisionno(e.target.value)}
                                                    // value={station}
                                                    input={<OutlinedInput placeholder="Tag" />}

                                                    MenuProps={MenuProps}
                                                >
                                                    {databasedonDivisionno.map((item) => (
                                                        <MenuItem key={item.stationcode} value={item.stationname}>
                                                            {item.stationname}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                                {/* {devicersuid && <p>You selected: {devicersuid}</p>} */}
                                            </FormControl>
                                            {/* {touched.station && errors.station && (
                                                <FormHelperText error id="helper-text-company-signup">
                                                    {errors.station}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <Stack spacing={1}>
                                            <FormControl fullWidth>
                                                <InputLabel id="demo-simple-select-helper">
                                                    Select Role
                                                </InputLabel>
                                                <Select multiple
                                                    name="roles"
                                                    // value={roles} 
                                                    onChange={(e) => setroles(e.target.value)}
                                                    input={<OutlinedInput placeholder="Tag" />}

                                                    MenuProps={MenuProps}
                                                >
                                                    {role.map((item) => (
                                                        <MenuItem key={item.id} value={item.rolename}>
                                                            {item.rolename}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                                {/* {devicersuid && <p>You selected: {devicersuid}</p>} */}
                                            </FormControl>

                                            {/* {touched.roles && errors.roles && (
                                                <FormHelperText error id="helper-text-company-signup">
                                                    {errors.roles}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Stack spacing={1}>
                                            <FormControl fullWidth>
                                                <InputLabel id="demo-simple-select-helper">
                                                    Select Resuid
                                                </InputLabel>
                                                <Select
                                                    multiple
                                                    // input={<OutlinedInput placeholder="Tag" />}
                                                    renderValue={(selected) => selected.join(', ')}
                                                    MenuProps={MenuProps}
                                                    name="devicersuid"
                                                    // value={devicersuid} 
                                                    onChange={(e) => setSelectedValue(e.target.value)}
                                                >
                                                    {data.map((item) => (
                                                        <MenuItem key={item.id} value={item}>
                                                            <Checkbox checked={devicersuid.indexOf(item) > -1} />
                                                            <ListItemText primary={item} />

                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                                {/* {devicersuid && <p>You selected: {devicersuid}</p>} */}
                                            </FormControl>

                                            {/* {touched.devicersuid && errors.deviceresuid && (
                                                <FormHelperText error id="helper-text-company-signup">
                                                    {errors.deviceresuid}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="password-signup">Password</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                // error={Boolean(touched.password && errors.password)}
                                                id="password-signup"
                                                type={showPassword ? 'text' : 'password'}
                                                // value={values.password}
                                                name="password"
                                                // onBlur={handleBlur}
                                                //  (
                                                onChange={(e) => setpassword(e.target.value)}
                                                endAdornment={
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            aria-label="toggle password visibility"
                                                            onClick={handleClickShowPassword}
                                                            onMouseDown={handleMouseDownPassword}
                                                            edge="end"
                                                            color="secondary"
                                                        >
                                                            {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                                                        </IconButton>
                                                    </InputAdornment>
                                                }
                                                placeholder="******"
                                                inputProps={{}}
                                            />
                                            {/* {touched.password && errors.password && (
                                                <FormHelperText error id="helper-text-password-signup">
                                                    {errors.password}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                        <FormControl fullWidth sx={{ mt: 2 }}>
                                            <Grid container spacing={2} alignItems="center">
                                                <Grid item>
                                                    <Box sx={{ bgcolor: level?.color, width: 85, height: 8, borderRadius: '7px' }} />
                                                </Grid>
                                                <Grid item>
                                                    <Typography variant="subtitle1" fontSize="0.75rem">
                                                        {level?.label}
                                                    </Typography>
                                                </Grid>
                                            </Grid>
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Stack spacing={1}>
                                            <InputLabel htmlFor="email-signup">Confirm Password</InputLabel>
                                            <OutlinedInput
                                                fullWidth
                                                // error={Boolean(touched.confirmpassword && errors.confirmpassword)}
                                                id="email-login"
                                                type="password"
                                                // value={values.password}
                                                name="confirmpassword"
                                                // onBlur={handleBlur}
                                                onChange={(e) => setconfirmpassword(e.target.value)}
                                                placeholder="Enter ConfirmPassword*.."
                                                inputProps={{}}
                                            />
                                            {/* {touched.confirmpassword && errors.confirmpassword && (
                                                <FormHelperText error id="helper-text-email-signup">
                                                    {errors.confirmpassword}
                                                </FormHelperText>
                                            )} */}
                                        </Stack>
                                    </Grid>

                                    {/* {errors.submit && (
                                        <Grid item xs={12}>
                                            <FormHelperText error>{errors.submit}</FormHelperText>
                                        </Grid>
                                    )} */}
                                    <Grid item xs={12}>
                                        <AnimateButton>
                                            <Button disableElevation fullWidth size="large" type="submit" variant="contained" color="primary">
                                                Create Account
                                            </Button>
                                        </AnimateButton>
                                    </Grid>
                                </Grid>
                            </form>

                        </Formik>
                    </CardContent>
                </Card>
            </Container>
        </>
    );
};

export default Register;