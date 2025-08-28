import {
  Checkbox,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableHead,
  TablePagination,
  TextField,
  Typography
} from '@mui/material';
import React, { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import { styled } from '@mui/material/styles';
import useAxiosServices from './useAxiosServices';

// import axiosInstance from 'utils/axiosAWS';
;

// Update the import statement

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary
}));

function createData(
  pin,
  name,
  Measurment_Type,
  Divider_Ratio,
  Calibration,
  Zero_offset,
  Unit,
  Fault,
  Max_FV,
  Min_FV,
  Source_Id,
  Destination_Id,
  Port,
  Sequence,
  Channel
) {
  return {
    pin,
    name,
    Measurment_Type,
    Divider_Ratio,
    Calibration,
    Zero_offset,
    Unit,
    Fault,
    Max_FV,
    Min_FV,
    Source_Id,
    Destination_Id,
    Port,
    Sequence,
    Channel
  };
}

const rows = [
  createData('DC1', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC2', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC3', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC4', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC5', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC6', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC7', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC8', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC9', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC10', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC11', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC12', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC13', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC14', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC15', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('DC16', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC1', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC2', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC3', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC4', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC5', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC6', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC7', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC8', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC9', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC10', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('CC11', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC1', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC2', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC3', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC4', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC5', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC6', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC7', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC8', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC9', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC10', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC11', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC12', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC13', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC14', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC15', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('VC16', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC1', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC2', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC3', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC4', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC5', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC6', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC7', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LDC8', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC1', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC2', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC3', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC4', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC5', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC6', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC7', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LCC8', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC1', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC2', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC3', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC4', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC5', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC6', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC7', '', '', '', '', '', '', '', '', '', '', '', '', '', ''),
  createData('LVC8', '', '', '', '', '', '', '', '', '', '', '', '', '', '')
];

export default function BasicGrid() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  // const [selectedRows, setSelectedRows] = useState([]);
  // const [rowData, setRowData] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [rsuId, setRsuId] = useState('');
  // const [rowInputData, setRowInputData] = useState({});
  const [data, setData] = useState('');
  const [selectedRsuId, setSelectedRsuId] = useState([]); // selected cfg_id from menu option
  const [rsuCfgIds, setRsuCfgIds] = useState([]); //selected rsui id data
  const [isRequestSuccessful, setIsRequestSuccessful] = useState(false);
  const [response, setResponse] = useState([]); //json response
  const [filteredData, setFilteredData] = useState([]);
  const [cfgid, setCfcid] = useState({});
  const [formData, setFormData] = useState({
    rsuId: '',
    channelIndexes: [0], // Default value for one channel
    device_cfg_id: '',
    device_Station_name: '',
    device_Station_code: '',
    device_Station_loc_code: '',
    device_name: '',
    device_digital_fs: '',
    device_current_fs: '',
    device_voltage_fs: '',
    device_current_log_thr: '',
    device_voltage_log_thr: '',
    device_n_digital_channels: '',
    device_n_current_channels: '',
    device_n_voltage_channels: '',
    device_n_digtal_logger_channels: '',
    device_n_current_logger_channels: '',
    device_n_voltage_logger_channels: '',
    device_ac_frequency: '',
    device_connection_interval: '',
    device_maxconnection_interval: '',
    device_buffer_size: '',
    device_ntp_ip: '',
    device_ntp_port: '',
    device_time_updt_inter: '',
    device_time_qlts_updt_inter: '',
    device_loc_gnss_updt_inter: '',
    device_logr_conn_inter: '',
    device_logr_rtu_id: ''
  });

  //console.log(setFormData);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // const handleRowCheckboxChange = (event, rowInputData) => {
  //    const { checked } = event.target;
  //    let updatedSelectedRows = [...selectedRows];
  //    let updatedRowData = [...rowData];

  //    if (checked) {
  //       updatedSelectedRows.push(rowInputData);
  //       updatedRowData.push({
  //          pin: rowInputData.pin,
  //          name: rowInputData.name,
  //          Measurment_Type: rowInputData.Measurment_Type,
  //          Divider_Ratio: rowInputData.Divider_Ratio,
  //          Calibration: rowInputData.Calibration,
  //          Zero_offset: rowInputData.Zero_offset,
  //          Unit: rowInputData.Unit,
  //          Fault: rowInputData.Fault,
  //          Max_FV: rowInputData.Max_FV,
  //          Min_FV: rowInputData.Min_FV,
  //          Source_Id: rowInputData.Source_Id,
  //          Destination_Id: rowInputData.Destination_Id,
  //          Port: rowInputData.Port,
  //          Sequence: rowInputData.Sequence,
  //          Channel: rowInputData.Channel
  //       });
  //    } else {
  //       updatedSelectedRows = updatedSelectedRows.filter((r) => r !== rowInputData);
  //       updatedRowData = updatedRowData.filter((r) => r.pin !== rowInputData.pin);
  //    }

  //    setSelectedRows(updatedSelectedRows);
  //    setRowData(updatedRowData);
  // };

  const handleSelectAllChange = (event) => {
    const { checked } = event.target;
    // let updatedSelectedRows = [];
    // let updatedRowData = [];

    if (checked) {
      // updatedSelectedRows = rows;
      updatedRowData = rows.map((rowInputData) => ({
        pin: rowInputData.pin,
        name: rowInputData.name,
        Measurment_Type: rowInputData.Measurment_Type,
        Divider_Ratio: rowInputData.Divider_Ratio,
        Calibration: rowInputData.Calibration,
        Zero_offset: rowInputData.Zero_offset,
        Unit: rowInputData.Unit,
        Fault: rowInputData.Fault,
        Max_FV: rowInputData.Max_FV,
        Min_FV: rowInputData.Min_FV,
        Source_Id: rowInputData.Source_Id,
        Destination_Id: rowInputData.Destination_Id,
        Port: rowInputData.Port,
        Sequence: rowInputData.Sequence,
        Channel: rowInputData.Channel
      }));
    }

    // setSelectedRows(updatedSelectedRows);
    // setRowData(updatedRowData);
    setSelectAll(checked);
  };

  // const handleTextFieldChange = (event, row, field) => {
  //    const { value } = event.target;
  //    const updatedRowData = [...rowData];
  //    const rowIndex = updatedRowData.findIndex((r) => r && r.pin === row.pin);

  //    if (rowIndex !== -1) {
  //       const updatedRowInputData = { ...rowInputData, [field]: value };
  //       setRowInputData(updatedRowInputData);

  //       updatedRowData[rowIndex] = {
  //          ...updatedRowData[rowIndex],
  //          [field]: value,
  //       };
  //       setRowData(updatedRowData);
  //    }
  // };
  // const isSelected = (row) => selectedRows.includes(row);

  // const emptyRows = rowsPerPage - Math.min(rowsPerPage, rows.length - page * rowsPerPage);

  const addRow = () => {
    const newRow = { gearType: '', groupName: '', name: '', assignChannels: '' };
    setData([...data, newRow]);
  };

  const deleteRow = (index) => {
    const updatedData = [...data];
    updatedData.splice(index, 1);
    setData(updatedData);
  };

  const handleInputChange = (event, index, field) => {
    const updatedData = [...data];
    updatedData[index][field] = event.target.value;
    setData(updatedData);
  };

  const handleRsuId = (event) => {
    setRsuId(event.target.value);
  };

  const handlePostRequest = () => {
    //debugger;
    const rsuIdToSend = `RSU_${rsuId}`;

    const payload = {
      rsu_id: rsuIdToSend
    };

    axios
      .post('/devconfig/getconfigurationsbyrsuid', payload)
      .then((response) => {
      
        const data = response.data;
        const rsuCfgIds = data.rsu_cfg;
        setRsuCfgIds(rsuCfgIds);
        const cfg_id = data.cfg_ids;
        setCfcid(cfg_id);
        setResponse(response.data);

        const jsonResponse = JSON.stringify(response.data);
        setResponse(jsonResponse);
      })
      .catch((error) => {
        console.error(error);
      });
    setIsRequestSuccessful(true);
  };

  const handleRsuIdChange1 = (event) => {
    const selectedValue = event.target.value;
    setSelectedRsuId(selectedValue);

    const rowInputData = cfgid && cfgid[selectedValue];
    setFilteredData(rowInputData);
  };

  //  console.log(response);
  // console.log(selectedRsuId);
  // console.log("id", cfgid);
  //console.log(filteredData);
  // console.log(filteredData.channels);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography sx={{ fontWeight: 'bold', textAlign: 'right' }}>
        <Button variant="contained" color="primary" sx={{ marginBottom: '10px' }}>
          Save Configuration
        </Button>
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Item>
            <Box sx={{ flexGrow: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={3}>
                  <Item>
                    <Typography style={{ color: 'black', fontWeight: 'bold', marginBottom: '5px' }}>Device Configurations:</Typography>
                    <TextField id="rsuId" label="Enter RSU ID" variant="outlined" value={rsuId} onChange={handleRsuId} />
                    <Button variant="contained" color="primary" onClick={handlePostRequest} disabled={isRequestSuccessful}>
                      Go
                    </Button>
                  </Item>
                </Grid>
                <Grid item xs={3}>
                  <Item>
                    <Typography style={{ color: 'black', fontWeight: 'bold', marginBottom: '5px' }}>Available Configurations:</Typography>
                    <FormControl variant="outlined" fullWidth>
                      <InputLabel id="rsu-label">Select RSU ID</InputLabel>
                      <Select labelId="rsu-label" id="rsu-select" label="Select RSU ID" value={selectedRsuId} onChange={handleRsuIdChange1}>
                        <MenuItem value="new_configuration">New Configuration</MenuItem>
                        {rsuCfgIds.map((rsuId, index) => (
                          <MenuItem key={index} value={rsuId}>
                            {rsuId}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Item>
                </Grid>
                <Grid item xs={3}>
                  <Item>
                    <Typography style={{ color: 'black', fontWeight: 'bold', marginBottom: '5px' }}>Job Status</Typography>
                    <TextField id="outlined-basic" label="Job Statue" variant="outlined" />
                  </Item>
                </Grid>
                <Grid item xs={3}>
                  <Item>
                    <Typography style={{ color: 'black', fontWeight: 'bold', marginBottom: '5px' }}>Date Time</Typography>
                    <TextField id="outlined-basic" variant="outlined" type="datetime-local" />
                  </Item>
                </Grid>
              </Grid>
            </Box>
          </Item>
        </Grid>
        {/* <div style={{ height: '100vh', overflow: 'auto' }}> */}
        <Box sx={{ maxHeight: '100vh', overflowY: 'auto', marginTop: '15px', marginLeft: '13px' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
            Device
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Configuration_name"
                    label="Configuration name"
                    variant="outlined"
                    style={{ width: '100%', color: 'black' }}
                    value={formData.device_cfg_id}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Station_name"
                    label="Station name"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_Station_name}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Station_code"
                    label="Station code"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_Station_code}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Location_code"
                    label="Location code"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_Station_loc_code}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Device_name"
                    label="Device name"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_name}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Digital_channel_sampling_rate"
                    label="Digital channel sampling rate (?)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_digital_fs}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Current_channel_sampling_rate"
                    label="Current channel sampling rate (?)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_current_fs}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Voltage_channel_sampling_rate"
                    label="Voltage channel sampling rate (?)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_voltage_fs}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Current_channel_logging_threshold"
                    label="Current channel logging threshold (%)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_current_log_thr}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Voltage_channel_logging_threshold"
                    label="Voltage channel logging threshold (%)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_voltage_log_thr}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Number of digital channels"
                    label="Number of digital channels"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_n_digital_channels}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Number_of_current_channels"
                    label="Number of current channels"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_n_current_channels}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Number_of_voltage_channels"
                    label="Number of voltage channels"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_n_voltage_channels}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Number_of_Digital_Logger_Chanels"
                    label="Number of Digital Logger Chanels"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_n_digtal_logger_channels}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Number_of_Current_Logger_Chanels"
                    label="Number of Current Logger Chanels"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_n_current_logger_channels}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Number_of_Voltage_Logger_Chanels"
                    label="Number of Voltage Logger Chanels"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_n_voltage_logger_channels}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="AC_frequency"
                    label="AC frequency"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_ac_frequency}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Cloud_connection_interval"
                    label="Cloud connection interval (second)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_connection_interval}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Maximum_connection_interval"
                    label="Maximum connection interval (second)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_maxconnection_interval}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Message_buffer_size"
                    label="Message buffer size (KB)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_buffer_size}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField id="NTP_IP" label="NTP IP" variant="outlined" style={{ width: '100%' }} value={formData.device_ntp_ip} />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField id="NTP_Port" label="NTP Port" variant="outlined" style={{ width: '100%' }} value={formData.device_ntp_port} />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Time_update_interval"
                    label="Time update interval (minutes)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_time_updt_inter}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="Time_update_interval_from_NTP"
                    label="Time update interval from NTP (minutes)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_time_qlts_updt_inter}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="GPS_location_update_interval"
                    label="GPS location update interval (minutes)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_loc_gnss_updt_inter}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="External_logger_connection_interval"
                    label="External logger connection interval (minutes)"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_logr_conn_inter}
                  />
                </Box>
              </Item>
              <Item>
                <Box sx={{ flexGrow: 1 }}>
                  <TextField
                    id="External_data_logger_ID"
                    label="External data logger ID"
                    variant="outlined"
                    style={{ width: '100%' }}
                    value={formData.device_logr_rtu_id}
                  />
                </Box>
              </Item>
            </Grid>
          </Grid>
        </Box>
        <Grid item xs={10} sx={{ maxHeight: '100vh', overflowX: 'auto' }}>
          <Grid item xs={12}>
            <Paper sx={{ width: '100%', overflow: 'hidden' }}>
              <TableContainer component={Paper}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
                  Channels
                </Typography>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell>
                        <Checkbox checked={selectAll} onChange={handleSelectAllChange} />
                      </TableCell>
                      {/* <TableCell align="center">Pin</TableCell> */}
                      <TableCell align="center">Name</TableCell>
                      <TableCell align="center">Measurement Type</TableCell>
                      <TableCell align="center">Divider Ratio</TableCell>
                      <TableCell align="center">Calibration</TableCell>
                      <TableCell align="center">Zero Offset</TableCell>
                      <TableCell align="center">Unit</TableCell>
                      <TableCell align="center">Fault</TableCell>
                      <TableCell align="center">Max FV</TableCell>
                      <TableCell align="center">Min FV</TableCell>
                      <TableCell align="center">Source Id</TableCell>
                      <TableCell align="center">Destination Id</TableCell>
                      <TableCell align="center">Port No.</TableCell>
                      <TableCell align="center">Sequence No.</TableCell>
                      <TableCell align="center">Channel No.</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredData?.channels &&
                      filteredData.channels.map((channel, index) => (
                        <TableRow key={index}>
                          <TableCell>{/* Render checkbox or other content for the row */}</TableCell>
                          {/* <TableCell align="center">{rows[index].pin}</TableCell> */}
                          <TableCell align="center">{channel.name}</TableCell>
                          <TableCell align="center">{channel.meas_type}</TableCell>
                          <TableCell align="center">{channel.divider_ratio}</TableCell>
                          <TableCell align="center">{channel.calibration}</TableCell>
                          <TableCell align="center">{channel.zero_offset}</TableCell>
                          <TableCell align="center">{channel.unit}</TableCell>
                          <TableCell align="center">{channel.name}</TableCell>
                          <TableCell align="center">{channel.measurementType}</TableCell>
                          <TableCell align="center">{channel.name}</TableCell>
                          <TableCell align="center">{channel.measurementType}</TableCell>
                          <TableCell align="center">{channel.name}</TableCell>
                          <TableCell align="center">{channel.measurementType}</TableCell>
                          <TableCell align="center">{channel.name}</TableCell>
                          <TableCell align="center">{channel.measurementType}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>

                <TablePagination
                  rowsPerPageOptions={[5, 10, 25]}
                  component="div"
                  count={rows.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </TableContainer>
            </Paper>
          </Grid>

          <Grid item xs={12}>
            <TableContainer sx={{ marginTop: '40px' }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
                Gears
              </Typography>
              <Button variant="outlined" color="primary" onClick={addRow}>
                Add Row
              </Button>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Gear Type</TableCell>
                    <TableCell>Group Name</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Assign Channels</TableCell>
                    <TableCell>Delete</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data &&
                    data.map((row, index) => (
                      <TableRow key={index}>
                        {/* <TableCell>
                                    <TextField
                                       type="text"
                                       value={row.gearType}
                                       id="gearType"
                                       label="Gear Type" variant="outlined"
                                       onChange={(event) => handleInputChange(event, index, 'gearType')}
                                    />
                                 </TableCell> */}
                        <TableCell>
                          <Select
                            value={row.gearType}
                            id="gearType"
                            onChange={(event) => handleInputChange(event, index, 'gearType')}
                            variant="outlined"
                            sx={{ minWidth: '300px' }}
                          >
                            <MenuItem value="point_machine">Point Machine</MenuItem>
                            <MenuItem value="track_relay">Track Circuit - Track Relay</MenuItem>
                            <MenuItem value="track_feed">Track Circuit - Track Feed</MenuItem>
                            <MenuItem value="led_signal">LED Signal</MenuItem>
                            <MenuItem value="axle_counter">Axle Counter</MenuItem>
                            <MenuItem value="lc_gate">LC Gate</MenuItem>
                            {/* Add more menu items as needed */}
                          </Select>
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="text"
                            value={row.groupName}
                            id="groupName"
                            label="Group Name"
                            variant="outlined"
                            onChange={(event) => handleInputChange(event, index, 'groupName')}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="text"
                            value={row.name}
                            id="name"
                            label="Name"
                            variant="outlined"
                            onChange={(event) => handleInputChange(event, index, 'name')}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="text"
                            value={row.assignChannels}
                            id="assignChannels"
                            label="Assign Channel"
                            variant="outlined"
                            onChange={(event) => handleInputChange(event, index, 'assignChannels')}
                          />
                        </TableCell>
                        <TableCell>
                          <IconButton onClick={() => deleteRow(index)}>Delete</IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
