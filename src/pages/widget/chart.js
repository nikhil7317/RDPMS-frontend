import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
  Box,
  Button,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography
} from '@mui/material';

// project import
import MainCard from 'components/MainCard';
import IconButton from 'components/@extended/IconButton';



import IncomeAreaChart from 'sections/dashboard/default/IncomeAreaChart';
import MonthlyBarChart from 'sections/dashboard/default/MonthlyBarChart';

import ReportChart from 'sections/dashboard/analytics/ReportChart';
import IncomeChart from 'sections/dashboard/analytics/IncomeChart';

import SalesChart from 'sections/dashboard/SalesChart';
import AcquisitionChannels from 'sections/dashboard/analytics/AcquisitionChannels';

// assets
import { DownloadOutlined, CaretDownOutlined } from '@ant-design/icons';

// sales report status
const status = [
  {
    value: 'today',
    label: 'Today'
  },
  {
    value: 'month',
    label: 'This Month'
  },
  {
    value: 'year',
    label: 'This Year'
  }
];

// ==============================|| WIDGET - CHARTS ||============================== //

const WidgetChart = () => {
  const theme = useTheme();

  const [value, setValue] = useState('today');
  const [slot, setSlot] = useState('week');
  const [quantity, setQuantity] = useState('By volume');

  const handleQuantity = (e) => {
    setQuantity(e.target.value);
  };

  const handleChange = (event, newAlignment) => {
    if (newAlignment) setSlot(newAlignment);
  };

  return (
    <Grid container rowSpacing={4.5} columnSpacing={3}>
      {/* row 1 */}
      <Grid item xs={12} sm={6} md={4} lg={3}>
        {/* <AnalyticsDataCard title="Total Users" count="78,250" percentage={70.5}>
          <UsersCardChart />
        </AnalyticsDataCard> */}
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        {/* <AnalyticsDataCard title="Total Order" count="18,800" percentage={27.4} isLoss color="warning">
          <OrdersCardChart />
        </AnalyticsDataCard> */}
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        {/* <AnalyticsDataCard title="Total Sales" count="$35,078" percentage={27.4} isLoss color="warning">
          <SalesCardChart />
        </AnalyticsDataCard> */}
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        {/* <AnalyticsDataCard title="Total Marketing" count="$1,12,083" percentage={70.5}>
          <MarketingCardChart />
        </AnalyticsDataCard> */}
      </Grid>

      {/* row 2 */}
      <Grid item xs={12} md={7} lg={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Unique Visitor</Typography>
          </Grid>
          <Grid item>
            <Stack direction="row" alignItems="center" spacing={0}>
              <Button
                size="small"
                onClick={() => setSlot('month')}
                color={slot === 'month' ? 'primary' : 'secondary'}
                variant={slot === 'month' ? 'outlined' : 'text'}
              >
                Month
              </Button>
              <Button
                size="small"
                onClick={() => setSlot('week')}
                color={slot === 'week' ? 'primary' : 'secondary'}
                variant={slot === 'week' ? 'outlined' : 'text'}
              >
                Week
              </Button>
            </Stack>
          </Grid>
        </Grid>
        <MainCard content={false} sx={{ mt: 1.5 }}>
          <Box sx={{ pt: 1, pr: 2 }}>
            <IncomeAreaChart slot={slot} />
          </Box>
        </MainCard>
      </Grid>
      <Grid item xs={12} md={5} lg={4}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Income Overview</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <Box sx={{ p: 3, pb: 0 }}>
            <Stack spacing={2}>
              <Typography variant="h6" color="textSecondary">
                This Week Statistics
              </Typography>
              <Typography variant="h3">$7,650</Typography>
            </Stack>
          </Box>
          <MonthlyBarChart />
        </MainCard>
      </Grid>

      {/* row 3 */}
      <Grid item xs={12} md={5} lg={4}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Analytics Report</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <List sx={{ p: 0, '& .MuiListItemButton-root': { py: 1.25 } }}>
            <ListItemButton divider>
              <ListItemText primary="Company Finance Growth" />
              <Typography variant="h5">+45.14%</Typography>
            </ListItemButton>
            <ListItemButton divider>
              <ListItemText primary="Company Expenses Ratio" />
              <Typography variant="h5">0.58%</Typography>
            </ListItemButton>
          </List>
          <ReportChart />
        </MainCard>
      </Grid>
      <Grid item xs={12} md={7} lg={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Income Overview</Typography>
          </Grid>
        </Grid>
        <MainCard content={false} sx={{ mt: 1.5 }}>
          <Grid item>
            <Grid container>
              <Grid item xs={12} sm={6}>
                <Stack sx={{ ml: 2, mt: 3 }} alignItems={{ xs: 'center', sm: 'flex-start' }}>
                  <Stack direction="row" alignItems="center">
                    <CaretDownOutlined style={{ color: theme.palette.error.main, paddingRight: '4px' }} />
                    <Typography color={theme.palette.error.main}>$1,12,900 (45.67%)</Typography>
                  </Stack>
                  <Typography color="textSecondary" sx={{ display: 'block' }}>
                    Compare to : 01 Dec 2021-08 Jan 2022
                  </Typography>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  justifyContent={{ xs: 'center', sm: 'flex-end' }}
                  sx={{ mt: 3, mr: 2 }}
                >
                  <ToggleButtonGroup exclusive onChange={handleChange} size="small" value={slot}>
                    <ToggleButton disabled={slot === 'week'} value="week" sx={{ px: 2, py: 0.5 }}>
                      Week
                    </ToggleButton>
                    <ToggleButton disabled={slot === 'month'} value="month" sx={{ px: 2, py: 0.5 }}>
                      Month
                    </ToggleButton>
                  </ToggleButtonGroup>
                  <Select value={quantity} onChange={handleQuantity} size="small">
                    <MenuItem value="By volume">By Volume</MenuItem>
                    <MenuItem value="By margin">By Margin</MenuItem>
                    <MenuItem value="By sales">By Sales</MenuItem>
                  </Select>
                  <IconButton
                    size="small"
                    sx={{
                      border: `1px solid ${theme.palette.grey[400]}`,
                      '&:hover': { backgroundColor: 'transparent' }
                    }}
                  >
                    <DownloadOutlined style={{ color: theme.palette.grey[900] }} />
                  </IconButton>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
          <Box sx={{ pt: 1 }}>
            <IncomeChart slot={slot} quantity={quantity} />
          </Box>
        </MainCard>
      </Grid>

      {/* row 4 */}
      <Grid item xs={12} md={7} lg={8}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Sales Report</Typography>
          </Grid>
          <Grid item>
            <TextField
              id="standard-select-currency"
              size="small"
              select
              value={value}
              onChange={(e) => setValue(e.target.value)}
              sx={{ '& .MuiInputBase-input': { py: 0.75, fontSize: '0.875rem' } }}
            >
              {status.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
        <SalesChart />
      </Grid>
      <Grid item xs={12} md={5} lg={4}>
        <AcquisitionChannels />
      </Grid>
    </Grid>
  );
};

export default WidgetChart;






// {
//   "cfg_ids": {
//       "15-1683956883": {
//           "ts": 1683956883,
//           "channels_datalogger": [
//               {
//                   "unit": "v",
//                   "minfv": 0,
//                   "name": "LDC1",
//                   "fault": 1,
//                   "maxfv": 0,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 1,
//                   "chn_no": 300,
//                   "port_no": 123
//               }
//           ],
//           "cfg_id": "15-1683956883",
//           "device": {
//               "time_src": 1,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 2,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC3",
//                   "fault": 3,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC4",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC5",
//                   "fault": 2,
//                   "maxfv": 0.7,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC6",
//                   "fault": 3,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC8",
//                   "fault": 2,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 2,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC2",
//                   "fault": 2,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC3",
//                   "fault": 3,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 202,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC4",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC5",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC6",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 205,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC7",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 206,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC8",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 207,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC9",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 208,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC10",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 209,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC11",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 210,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC12",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 211,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC13",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 212,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 4,
//                   "name": "VC14",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 213,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC15",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 214,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC16",
//                   "fault": 2,
//                   "maxfv": 8,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "DC",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15
//                   ],
//                   "type": 1,
//                   "group_name": "DIGI",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "Curr",
//                   "channels": [
//                       100,
//                       101,
//                       102,
//                       103,
//                       104,
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 1,
//                   "group_name": "CC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201,
//                       202,
//                       207,
//                       208,
//                       209,
//                       210,
//                       211
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv1",
//                   "channels": [
//                       203,
//                       204,
//                       205,
//                       206,
//                       212,
//                       213,
//                       214,
//                       215
//                   ],
//                   "type": 1,
//                   "group_name": "vv1",
//                   "channels_datalogger": [
//                       300
//                   ]
//               }
//           ],
//           "name": "RSU_15v34",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683889019": {
//           "ts": 1683889019,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683889019",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.5,
//                   "name": "CC2",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.4,
//                   "name": "CC3",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "CC4",
//                   "fault": 3,
//                   "maxfv": 2,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 2,
//                   "maxfv": 0.4,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC8",
//                   "fault": 2,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC2",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC3",
//                   "fault": 2,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 202,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 3,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 4,
//                   "name": "VC6",
//                   "fault": 2,
//                   "maxfv": 9,
//                   "meas_type": 2,
//                   "id": 205,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 5,
//                   "name": "VC7",
//                   "fault": 1,
//                   "maxfv": 8,
//                   "meas_type": 2,
//                   "id": 206,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC8",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 207,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC9",
//                   "fault": 1,
//                   "maxfv": 9,
//                   "meas_type": 2,
//                   "id": 208,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC10",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 209,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC11",
//                   "fault": 3,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 210,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC12",
//                   "fault": 1,
//                   "maxfv": 4,
//                   "meas_type": 2,
//                   "id": 211,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 4,
//                   "name": "VC13",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 212,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC14",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 213,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC15",
//                   "fault": 3,
//                   "maxfv": 4,
//                   "meas_type": 2,
//                   "id": 214,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       201,
//                       202,
//                       205,
//                       206,
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104,
//                       106,
//                       132
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15,
//                       101,
//                       102,
//                       103,
//                       203,
//                       204,
//                       207,
//                       208,
//                       209,
//                       210,
//                       211,
//                       212,
//                       213,
//                       214
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v28",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683100575": {
//           "ts": 1683100575,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683100575",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 0.41515
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       103,
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "POKPM",
//                   "channels": [
//                       101,
//                       102,
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v8",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683884391": {
//           "ts": 1683884391,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683884391",
//           "device": {
//               "time_src": 1,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v24",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683010054": {
//           "ts": 1683010054,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683010054",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               }
//           ],
//           "gears": [
//               {
//                   "name": "TC",
//                   "channels": [
//                       103,
//                       200
//                   ],
//                   "type": 2,
//                   "group_name": "ROK_TC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "LS",
//                   "channels": [
//                       105
//                   ],
//                   "type": 3,
//                   "group_name": "ROK_LS",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "AC",
//                   "channels": [
//                       100,
//                       203
//                   ],
//                   "type": 4,
//                   "group_name": "ROK_AC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v4",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1682934036": {
//           "ts": 1682934036,
//           "channels_datalogger": [],
//           "cfg_id": "15-1682934036",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "ROK296AT",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "ROK296BT",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "ROKUMT3",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK_CC1",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 0.413625
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK_CC2",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK_CC3",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 0.41515
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Digital",
//                   "channels": [
//                       0,
//                       1,
//                       2
//                   ],
//                   "type": 3,
//                   "group_name": "ROK_DIG",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "Current",
//                   "channels": [
//                       100,
//                       101,
//                       102
//                   ],
//                   "type": 0,
//                   "group_name": "ROK_CC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v2",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683889521": {
//           "ts": 1683889521,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683889521",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.5,
//                   "name": "CC2",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.4,
//                   "name": "CC3",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "CC4",
//                   "fault": 3,
//                   "maxfv": 2,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 2,
//                   "maxfv": 0.4,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC8",
//                   "fault": 2,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC2",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC3",
//                   "fault": 2,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 202,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 3,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 4,
//                   "name": "VC6",
//                   "fault": 2,
//                   "maxfv": 9,
//                   "meas_type": 2,
//                   "id": 205,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 5,
//                   "name": "VC7",
//                   "fault": 1,
//                   "maxfv": 8,
//                   "meas_type": 2,
//                   "id": 206,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC8",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 207,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC9",
//                   "fault": 1,
//                   "maxfv": 9,
//                   "meas_type": 2,
//                   "id": 208,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC10",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 209,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC11",
//                   "fault": 3,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 210,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC12",
//                   "fault": 1,
//                   "maxfv": 4,
//                   "meas_type": 2,
//                   "id": 211,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 4,
//                   "name": "VC13",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 212,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC14",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 213,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC15",
//                   "fault": 3,
//                   "maxfv": 4,
//                   "meas_type": 2,
//                   "id": 214,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       201,
//                       202,
//                       205,
//                       206,
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104,
//                       106,
//                       132
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15,
//                       101,
//                       102,
//                       103,
//                       203,
//                       204,
//                       207,
//                       208,
//                       209,
//                       210,
//                       211,
//                       212,
//                       213,
//                       214
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v29",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683981383": {
//           "ts": 1683981383,
//           "channels_datalogger": [
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC1",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 12,
//                   "chn_no": 4096,
//                   "port_no": 123
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC2",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 301,
//                   "dest_id": 13,
//                   "chn_no": 4095,
//                   "port_no": 124
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC3",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 302,
//                   "dest_id": 14,
//                   "chn_no": 4094,
//                   "port_no": 125
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC4",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 303,
//                   "dest_id": 15,
//                   "chn_no": 4093,
//                   "port_no": 126
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC5",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 304,
//                   "dest_id": 16,
//                   "chn_no": 4092,
//                   "port_no": 127
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC6",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 305,
//                   "dest_id": 17,
//                   "chn_no": 4091,
//                   "port_no": 128
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC7",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 306,
//                   "dest_id": 18,
//                   "chn_no": 4090,
//                   "port_no": 129
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC8",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 307,
//                   "dest_id": 19,
//                   "chn_no": 4089,
//                   "port_no": 120
//               },
//               {
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "LCC1",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 340,
//                   "dest_id": 1,
//                   "chn_no": 4088,
//                   "port_no": 11
//               },
//               {
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "LCC2",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 341,
//                   "dest_id": 2,
//                   "chn_no": 4087,
//                   "port_no": 1
//               },
//               {
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "LCC3",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 342,
//                   "dest_id": 3,
//                   "chn_no": 4086,
//                   "port_no": 2
//               }
//           ],
//           "cfg_id": "15-1683981383",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC2",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "dc",
//                   "channels": [
//                       0,
//                       1
//                   ],
//                   "type": 1,
//                   "group_name": "dc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "cc",
//                   "channels": [
//                       100,
//                       101
//                   ],
//                   "type": 2,
//                   "group_name": "cc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": [
//                       340,
//                       341,
//                       342
//                   ]
//               },
//               {
//                   "name": "ax",
//                   "channels": [],
//                   "type": 4,
//                   "group_name": "ax",
//                   "channels_datalogger": [
//                       300,
//                       301,
//                       302,
//                       303,
//                       304,
//                       305,
//                       306,
//                       307
//                   ]
//               }
//           ],
//           "name": "RSU_15v39",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683104914": {
//           "ts": 1683104914,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683104914",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 0.41515
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       103,
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       101,
//                       102,
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v10",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683957304": {
//           "ts": 1683957304,
//           "channels_datalogger": [
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 12,
//                   "chn_no": 300,
//                   "port_no": 123
//               }
//           ],
//           "cfg_id": "15-1683957304",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC2",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "dc",
//                   "channels": [
//                       0,
//                       1
//                   ],
//                   "type": 1,
//                   "group_name": "dc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "cc",
//                   "channels": [
//                       100,
//                       101
//                   ],
//                   "type": 2,
//                   "group_name": "cc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ax",
//                   "channels": [],
//                   "type": 4,
//                   "group_name": "ax",
//                   "channels_datalogger": [
//                       300
//                   ]
//               }
//           ],
//           "name": "RSU_15v35",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683004152": {
//           "ts": 1683004152,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683004152",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 0.413625
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               }
//           ],
//           "gears": [
//               {
//                   "name": "TC",
//                   "channels": [
//                       103,
//                       200
//                   ],
//                   "type": 2,
//                   "group_name": "ROK_TC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "LS",
//                   "channels": [
//                       105
//                   ],
//                   "type": 3,
//                   "group_name": "ROK_LS",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "AC",
//                   "channels": [
//                       100,
//                       203
//                   ],
//                   "type": 4,
//                   "group_name": "ROK_AC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v3",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683887512": {
//           "ts": 1683887512,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683887512",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 3,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v26",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683883098": {
//           "ts": 1683883098,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683883098",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v22",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683611091": {
//           "ts": 1683611091,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683611091",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 0.437229
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 0.437229
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Current",
//                   "channels": [
//                       100,
//                       101
//                   ],
//                   "type": 2,
//                   "group_name": "Curr",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v11",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "Noida",
//               "code": "NDS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683884028": {
//           "ts": 1683884028,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683884028",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v23",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683956752": {
//           "ts": 1683956752,
//           "channels_datalogger": [
//               {
//                   "unit": "",
//                   "minfv": 1,
//                   "name": "LDC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 12,
//                   "chn_no": 302,
//                   "port_no": 123
//               }
//           ],
//           "cfg_id": "15-1683956752",
//           "device": {
//               "time_src": 1,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 2,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC3",
//                   "fault": 3,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC4",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC5",
//                   "fault": 2,
//                   "maxfv": 0.7,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC6",
//                   "fault": 3,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC8",
//                   "fault": 2,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 2,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC2",
//                   "fault": 2,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC3",
//                   "fault": 3,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 202,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC4",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC5",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC6",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 205,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC7",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 206,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC8",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 207,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC9",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 208,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC10",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 209,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC11",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 210,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC12",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 211,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC13",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 212,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 4,
//                   "name": "VC14",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 213,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC15",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 214,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC16",
//                   "fault": 2,
//                   "maxfv": 8,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "DC",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15
//                   ],
//                   "type": 1,
//                   "group_name": "DIGI",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "Curr",
//                   "channels": [
//                       100,
//                       101,
//                       102,
//                       103,
//                       104,
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 1,
//                   "group_name": "CC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201,
//                       202,
//                       207,
//                       208,
//                       209,
//                       210,
//                       211
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv1",
//                   "channels": [
//                       203,
//                       204,
//                       205,
//                       206,
//                       212,
//                       213,
//                       214,
//                       215
//                   ],
//                   "type": 1,
//                   "group_name": "vv1",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "AX",
//                   "channels": [],
//                   "type": 4,
//                   "group_name": "AX",
//                   "channels_datalogger": [
//                       300
//                   ]
//               }
//           ],
//           "name": "RSU_15v33",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683104774": {
//           "ts": 1683104774,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683104774",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 0.41515
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       103,
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "POKPM",
//                   "channels": [
//                       101,
//                       102,
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v9",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683887378": {
//           "ts": 1683887378,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683887378",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v25",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683969751": {
//           "ts": 1683969751,
//           "channels_datalogger": [
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC1",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 12,
//                   "chn_no": 4096,
//                   "port_no": 123
//               }
//           ],
//           "cfg_id": "15-1683969751",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC2",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "dc",
//                   "channels": [
//                       0,
//                       1
//                   ],
//                   "type": 1,
//                   "group_name": "dc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "cc",
//                   "channels": [
//                       100,
//                       101
//                   ],
//                   "type": 2,
//                   "group_name": "cc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ax",
//                   "channels": [],
//                   "type": 4,
//                   "group_name": "ax",
//                   "channels_datalogger": [
//                       300
//                   ]
//               }
//           ],
//           "name": "RSU_15v37",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683882059": {
//           "ts": 1683882059,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683882059",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v21",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683623663": {
//           "ts": 1683623663,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683623663",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC6",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.418971
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 0.414965
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC8",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 0.416699
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Current",
//                   "channels": [
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 2,
//                   "group_name": "Curr",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v15",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "Noida",
//               "code": "NDS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683695047": {
//           "ts": 1683695047,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683695047",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v20",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683097404": {
//           "ts": 1683097404,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683097404",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       203
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       103,
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v7",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683888123": {
//           "ts": 1683888123,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683888123",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 3,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "DC",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15
//                   ],
//                   "type": 1,
//                   "group_name": "DC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v27",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683625923": {
//           "ts": 1683625923,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683625923",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1,
//                   "name": "C_CH1",
//                   "fault": 1,
//                   "maxfv": 4,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.03044
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1,
//                   "name": "C_CH2",
//                   "fault": 1,
//                   "maxfv": 3.4,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 10.15096
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1,
//                   "name": "C_CH3",
//                   "fault": 1,
//                   "maxfv": 3.5,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 10.05153
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0,
//                   "name": "C_CH4",
//                   "fault": 1,
//                   "maxfv": 3.3,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 10.18426
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC5",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.416876
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC6",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.418971
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 0.414965
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC8",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 0.416699
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Current",
//                   "channels": [
//                       100,
//                       101,
//                       102,
//                       103,
//                       104,
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 2,
//                   "group_name": "Curr",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v17",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "Noida",
//               "code": "NDS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683612234": {
//           "ts": 1683612234,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683612234",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v13",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683978464": {
//           "ts": 1683978464,
//           "channels_datalogger": [
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC1",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 12,
//                   "chn_no": 4096,
//                   "port_no": 123
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC2",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 301,
//                   "dest_id": 13,
//                   "chn_no": 4095,
//                   "port_no": 124
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC3",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 302,
//                   "dest_id": 14,
//                   "chn_no": 4094,
//                   "port_no": 125
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC4",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 303,
//                   "dest_id": 15,
//                   "chn_no": 4093,
//                   "port_no": 126
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC5",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 304,
//                   "dest_id": 16,
//                   "chn_no": 4092,
//                   "port_no": 127
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC6",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 305,
//                   "dest_id": 17,
//                   "chn_no": 4091,
//                   "port_no": 128
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC7",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 306,
//                   "dest_id": 18,
//                   "chn_no": 4090,
//                   "port_no": 129
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC8",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 307,
//                   "dest_id": 19,
//                   "chn_no": 4089,
//                   "port_no": 120
//               }
//           ],
//           "cfg_id": "15-1683978464",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC2",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "dc",
//                   "channels": [
//                       0,
//                       1
//                   ],
//                   "type": 1,
//                   "group_name": "dc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "cc",
//                   "channels": [
//                       100,
//                       101
//                   ],
//                   "type": 2,
//                   "group_name": "cc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ax",
//                   "channels": [],
//                   "type": 4,
//                   "group_name": "ax",
//                   "channels_datalogger": [
//                       300,
//                       301,
//                       302,
//                       303,
//                       304,
//                       305,
//                       306,
//                       307
//                   ]
//               }
//           ],
//           "name": "RSU_15v38",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683630441": {
//           "ts": 1683630441,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683630441",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": false,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.2,
//                   "name": "C_CH1",
//                   "fault": 1,
//                   "maxfv": 4.5,
//                   "meas_type": 1,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.4,
//                   "name": "C_CH2",
//                   "fault": 3,
//                   "maxfv": 4.2,
//                   "meas_type": 1,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.6,
//                   "name": "C_CH3",
//                   "fault": 2,
//                   "maxfv": 4.1,
//                   "meas_type": 1,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.8,
//                   "name": "C_CH4",
//                   "fault": 3,
//                   "maxfv": 4,
//                   "meas_type": 1,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "C_CH5",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.40819
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "C_CH6",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40819
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "C_CH7",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 0.40819
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "C_CH8",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 0.40819
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Current",
//                   "channels": [
//                       100,
//                       101,
//                       102,
//                       103,
//                       104,
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 2,
//                   "group_name": "CC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v19",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "Noida",
//               "code": "NDS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683981732": {
//           "ts": 1683981732,
//           "channels_datalogger": [
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC1",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 12,
//                   "chn_no": 4096,
//                   "port_no": 123
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC2",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 301,
//                   "dest_id": 13,
//                   "chn_no": 4095,
//                   "port_no": 124
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC3",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 302,
//                   "dest_id": 14,
//                   "chn_no": 4094,
//                   "port_no": 125
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC4",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 303,
//                   "dest_id": 15,
//                   "chn_no": 4093,
//                   "port_no": 126
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC5",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 304,
//                   "dest_id": 16,
//                   "chn_no": 4092,
//                   "port_no": 127
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC6",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 305,
//                   "dest_id": 17,
//                   "chn_no": 4091,
//                   "port_no": 128
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC7",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 306,
//                   "dest_id": 18,
//                   "chn_no": 4090,
//                   "port_no": 129
//               },
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC8",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 307,
//                   "dest_id": 19,
//                   "chn_no": 4089,
//                   "port_no": 120
//               },
//               {
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "LCC1",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 340,
//                   "dest_id": 1,
//                   "chn_no": 4088,
//                   "port_no": 11
//               },
//               {
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "LCC2",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 341,
//                   "dest_id": 2,
//                   "chn_no": 4087,
//                   "port_no": 1
//               },
//               {
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "LCC3",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 342,
//                   "dest_id": 3,
//                   "chn_no": 4086,
//                   "port_no": 2
//               }
//           ],
//           "cfg_id": "15-1683981732",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC2",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "dc",
//                   "channels": [
//                       0,
//                       1
//                   ],
//                   "type": 1,
//                   "group_name": "dc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "cc",
//                   "channels": [
//                       100,
//                       101
//                   ],
//                   "type": 2,
//                   "group_name": "cc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": [
//                       340,
//                       341,
//                       342
//                   ]
//               },
//               {
//                   "name": "ax",
//                   "channels": [],
//                   "type": 4,
//                   "group_name": "ax",
//                   "channels_datalogger": [
//                       300,
//                       301,
//                       302,
//                       303,
//                       304,
//                       305,
//                       306,
//                       307
//                   ]
//               }
//           ],
//           "name": "RSU_15v40",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683611775": {
//           "ts": 1683611775,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683611775",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK206_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 0.41515
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       103,
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       101,
//                       102,
//                       203,
//                       204
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v12",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1682933754": {
//           "ts": 1682933754,
//           "channels_datalogger": [],
//           "cfg_id": "15-1682933754",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "ROK_296AT",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "ROK_296BT",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "ROK_UMT3",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK_CC1",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 0.413625
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK_CC2",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK_CC3",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 0.41515
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Digital",
//                   "channels": [
//                       0,
//                       1,
//                       2
//                   ],
//                   "type": 3,
//                   "group_name": "ROK_DIG",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "Current",
//                   "channels": [
//                       100,
//                       101,
//                       102
//                   ],
//                   "type": 0,
//                   "group_name": "ROK_CC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683892987": {
//           "ts": 1683892987,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683892987",
//           "device": {
//               "time_src": 1,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 2,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC3",
//                   "fault": 3,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC4",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC5",
//                   "fault": 2,
//                   "maxfv": 0.7,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC6",
//                   "fault": 3,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC8",
//                   "fault": 2,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 2,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC2",
//                   "fault": 2,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC3",
//                   "fault": 3,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 202,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC4",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC5",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC6",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 205,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC7",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 206,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC8",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 207,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC9",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 208,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC10",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 209,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC11",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 210,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC12",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 211,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC13",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 212,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 4,
//                   "name": "VC14",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 213,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC15",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 214,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC16",
//                   "fault": 2,
//                   "maxfv": 8,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "DC",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15
//                   ],
//                   "type": 1,
//                   "group_name": "DIGI",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "Curr",
//                   "channels": [
//                       100,
//                       101,
//                       102,
//                       103,
//                       104,
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 1,
//                   "group_name": "CC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201,
//                       202,
//                       207,
//                       208,
//                       209,
//                       210,
//                       211
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv1",
//                   "channels": [
//                       203,
//                       204,
//                       205,
//                       206,
//                       212,
//                       213,
//                       214,
//                       215
//                   ],
//                   "type": 1,
//                   "group_name": "vv1",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v32",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683890638": {
//           "ts": 1683890638,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683890638",
//           "device": {
//               "time_src": 1,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": false,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "DC",
//                   "channels": [
//                       0,
//                       1
//                   ],
//                   "type": 1,
//                   "group_name": "DIGI",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v31",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683891242": {
//           "ts": 1683891242,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683891242",
//           "device": {
//               "time_src": 1,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": false,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 2,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC3",
//                   "fault": 3,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC4",
//                   "fault": 1,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "CC5",
//                   "fault": 2,
//                   "maxfv": 0.7,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC6",
//                   "fault": 3,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.3,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC8",
//                   "fault": 2,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 2,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC2",
//                   "fault": 2,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC3",
//                   "fault": 3,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 202,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC4",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC5",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC6",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 205,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC7",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 206,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC8",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 207,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC9",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 208,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC10",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 209,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC11",
//                   "fault": 1,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 210,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC12",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 211,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC13",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 212,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 4,
//                   "name": "VC14",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 213,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC15",
//                   "fault": 1,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 214,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3,
//                   "name": "VC16",
//                   "fault": 2,
//                   "maxfv": 8,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "DC",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15
//                   ],
//                   "type": 1,
//                   "group_name": "DIGI",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "Curr",
//                   "channels": [
//                       100,
//                       101,
//                       102,
//                       103,
//                       104,
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 1,
//                   "group_name": "CC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201,
//                       202,
//                       207,
//                       208,
//                       209,
//                       210,
//                       211
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv1",
//                   "channels": [
//                       203,
//                       204,
//                       205,
//                       206,
//                       212,
//                       213,
//                       214,
//                       215
//                   ],
//                   "type": 1,
//                   "group_name": "vv1",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v31",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683628780": {
//           "ts": 1683628780,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683628780",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": false,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.2,
//                   "name": "C_CH1",
//                   "fault": 1,
//                   "maxfv": 4.5,
//                   "meas_type": 1,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.4,
//                   "name": "C_CH2",
//                   "fault": 3,
//                   "maxfv": 4.2,
//                   "meas_type": 1,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.6,
//                   "name": "C_CH3",
//                   "fault": 2,
//                   "maxfv": 4.1,
//                   "meas_type": 1,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 1.8,
//                   "name": "C_CH4",
//                   "fault": 3,
//                   "maxfv": 4,
//                   "meas_type": 1,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 10.26959
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Current",
//                   "channels": [
//                       100,
//                       101,
//                       102,
//                       103
//                   ],
//                   "type": 2,
//                   "group_name": "CC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v18",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "Noida",
//               "code": "NDS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683010380": {
//           "ts": 1683010380,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683010380",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK201_B",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 0.418782
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               }
//           ],
//           "gears": [
//               {
//                   "name": "TC",
//                   "channels": [
//                       103,
//                       200
//                   ],
//                   "type": 2,
//                   "group_name": "ROK_TC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "LS",
//                   "channels": [
//                       105
//                   ],
//                   "type": 3,
//                   "group_name": "ROK_LS",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "AC",
//                   "channels": [
//                       100,
//                       203
//                   ],
//                   "type": 4,
//                   "group_name": "ROK_AC",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v6",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683890382": {
//           "ts": 1683890382,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683890382",
//           "device": {
//               "time_src": 3,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "128.138.141.172",
//               "enl_raillogr": true,
//               "ntp_port": "123",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC3",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 2,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC4",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 3,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC5",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 4,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC6",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 5,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC7",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 6,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC8",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 7,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC9",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 8,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC10",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 9,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC11",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 10,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC12",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 11,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC13",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 12,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC14",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 13,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC15",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 14,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC16",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 15,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "A",
//                   "minfv": 0.3,
//                   "name": "ROK201_A",
//                   "fault": 1,
//                   "maxfv": 2.3,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 10.1277
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.5,
//                   "name": "CC2",
//                   "fault": 3,
//                   "maxfv": 1,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.4,
//                   "name": "CC3",
//                   "fault": 2,
//                   "maxfv": 1,
//                   "meas_type": 2,
//                   "id": 102,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 1,
//                   "name": "CC4",
//                   "fault": 3,
//                   "maxfv": 2,
//                   "meas_type": 2,
//                   "id": 103,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "ROK206_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.415669
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.3,
//                   "name": "ROK202_A",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 1,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.40978
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 2,
//                   "maxfv": 0.4,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.1,
//                   "name": "CC8",
//                   "fault": 2,
//                   "maxfv": 0.2,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3.5,
//                   "name": "ROK204_A",
//                   "fault": 1,
//                   "maxfv": 5.4,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC2",
//                   "fault": 2,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC3",
//                   "fault": 2,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 202,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_A",
//                   "fault": 1,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 203,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 14.7,
//                   "name": "ROK205_B",
//                   "fault": 3,
//                   "maxfv": 17.3,
//                   "meas_type": 2,
//                   "id": 204,
//                   "divider_ratio": 28.5,
//                   "calibration": 1.006192
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 4,
//                   "name": "VC6",
//                   "fault": 2,
//                   "maxfv": 9,
//                   "meas_type": 2,
//                   "id": 205,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 5,
//                   "name": "VC7",
//                   "fault": 1,
//                   "maxfv": 8,
//                   "meas_type": 2,
//                   "id": 206,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC8",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 207,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC9",
//                   "fault": 1,
//                   "maxfv": 9,
//                   "meas_type": 2,
//                   "id": 208,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC10",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 209,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC11",
//                   "fault": 3,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 210,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC12",
//                   "fault": 1,
//                   "maxfv": 4,
//                   "meas_type": 2,
//                   "id": 211,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 4,
//                   "name": "VC13",
//                   "fault": 2,
//                   "maxfv": 6,
//                   "meas_type": 2,
//                   "id": 212,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 2,
//                   "name": "VC14",
//                   "fault": 3,
//                   "maxfv": 5,
//                   "meas_type": 2,
//                   "id": 213,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "VC15",
//                   "fault": 3,
//                   "maxfv": 4,
//                   "meas_type": 2,
//                   "id": 214,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "V",
//                   "minfv": 3.4,
//                   "name": "ROK203_A",
//                   "fault": 1,
//                   "maxfv": 9.2,
//                   "meas_type": 2,
//                   "id": 215,
//                   "divider_ratio": 7.8,
//                   "calibration": 1.010394
//               }
//           ],
//           "gears": [
//               {
//                   "name": "REVolt",
//                   "channels": [
//                       200
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FEVolt",
//                   "channels": [
//                       201,
//                       202,
//                       205,
//                       206,
//                       215
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEV",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "RECurr",
//                   "channels": [
//                       100,
//                       104,
//                       106,
//                       132
//                   ],
//                   "type": 1,
//                   "group_name": "ROKREC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "FECurr",
//                   "channels": [
//                       105
//                   ],
//                   "type": 2,
//                   "group_name": "ROKFEC",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ROKPM",
//                   "channels": [
//                       0,
//                       1,
//                       2,
//                       3,
//                       4,
//                       5,
//                       6,
//                       7,
//                       8,
//                       9,
//                       10,
//                       11,
//                       12,
//                       13,
//                       14,
//                       15,
//                       101,
//                       102,
//                       103,
//                       203,
//                       204,
//                       207,
//                       208,
//                       209,
//                       210,
//                       211,
//                       212,
//                       213,
//                       214
//                   ],
//                   "type": 0,
//                   "group_name": "ROKPM",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v30",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-002"
//           }
//       },
//       "15-1683969549": {
//           "ts": 1683969549,
//           "channels_datalogger": [
//               {
//                   "unit": "v",
//                   "minfv": 1,
//                   "name": "LDC1",
//                   "fault": 0,
//                   "maxfv": 1,
//                   "meas_type": 1,
//                   "id": 300,
//                   "dest_id": 12,
//                   "chn_no": 500,
//                   "port_no": 123
//               }
//           ],
//           "cfg_id": "15-1683969549",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC1",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 0,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "",
//                   "minfv": 0,
//                   "name": "DC2",
//                   "fault": 1,
//                   "maxfv": 1,
//                   "meas_type": 0,
//                   "id": 1,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC1",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 100,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC2",
//                   "fault": 1,
//                   "maxfv": 0.6,
//                   "meas_type": 2,
//                   "id": 101,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC1",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 200,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "v",
//                   "minfv": 3,
//                   "name": "VC2",
//                   "fault": 1,
//                   "maxfv": 7,
//                   "meas_type": 2,
//                   "id": 201,
//                   "divider_ratio": 1,
//                   "calibration": 1
//               }
//           ],
//           "gears": [
//               {
//                   "name": "dc",
//                   "channels": [
//                       0,
//                       1
//                   ],
//                   "type": 1,
//                   "group_name": "dc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "cc",
//                   "channels": [
//                       100,
//                       101
//                   ],
//                   "type": 2,
//                   "group_name": "cc",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "vv",
//                   "channels": [
//                       200,
//                       201
//                   ],
//                   "type": 0,
//                   "group_name": "vv",
//                   "channels_datalogger": []
//               },
//               {
//                   "name": "ax",
//                   "channels": [],
//                   "type": 4,
//                   "group_name": "ax",
//                   "channels_datalogger": [
//                       300
//                   ]
//               }
//           ],
//           "name": "RSU_15v36",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "New Delhi",
//               "code": "NDLS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683623254": {
//           "ts": 1683623254,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683623254",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 0.414965
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC8",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 0.416699
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Current",
//                   "channels": [
//                       106,
//                       132
//                   ],
//                   "type": 2,
//                   "group_name": "Curr",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v14",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "Noida",
//               "code": "NDS",
//               "loc_code": "L-003"
//           }
//       },
//       "15-1683624553": {
//           "ts": 1683624553,
//           "channels_datalogger": [],
//           "cfg_id": "15-1683624553",
//           "device": {
//               "time_src": 2,
//               "current_fs": 625,
//               "buffer_size": 5,
//               "time_qlts_updt_inter": 60,
//               "loc_src": true,
//               "digital_fs": 1500,
//               "ntp_ip": "",
//               "enl_raillogr": true,
//               "ntp_port": "",
//               "current_log_thr": 0.05,
//               "voltage_log_thr": 0.05,
//               "n_voltage_channels": 16,
//               "n_digital_channels": 16,
//               "maxconnection_interval": 60,
//               "ac_frequency": 50,
//               "logr_rtu_id": 1,
//               "time_src_pri": 1,
//               "loc_gnss_updt_inter": 60,
//               "voltage_fs": 625,
//               "n_current_channels": 8,
//               "name": "RSU_15",
//               "n_voltage_logger_channels": 8,
//               "connection_interval": 20,
//               "time_updt_inter": 60,
//               "n_digtal_logger_channels": 8,
//               "report_only_on_buf_full": false,
//               "logr_conn_inter": 1,
//               "n_current_logger_channels": 8
//           },
//           "channels": [
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC5",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 104,
//                   "divider_ratio": 1,
//                   "calibration": 0.416876
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC6",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 105,
//                   "divider_ratio": 1,
//                   "calibration": 0.418971
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC7",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 106,
//                   "divider_ratio": 1,
//                   "calibration": 0.414965
//               },
//               {
//                   "zero_offset": 0.01,
//                   "unit": "mA",
//                   "minfv": 0.2,
//                   "name": "CC8",
//                   "fault": 1,
//                   "maxfv": 0.5,
//                   "meas_type": 2,
//                   "id": 132,
//                   "divider_ratio": 1,
//                   "calibration": 0.416699
//               }
//           ],
//           "gears": [
//               {
//                   "name": "Current",
//                   "channels": [
//                       105,
//                       106,
//                       132
//                   ],
//                   "type": 2,
//                   "group_name": "Curr",
//                   "channels_datalogger": []
//               }
//           ],
//           "name": "RSU_15v16",
//           "rsu_id": "RSU_15",
//           "station": {
//               "name": "Noida",
//               "code": "NDS",
//               "loc_code": "L-003"
//           }
//       }
//   },
//   "rsu_cfg": [
//       "15-1683956883",
//       "15-1683889019",
//       "15-1683100575",
//       "15-1683884391",
//       "15-1683010054",
//       "15-1682934036",
//       "15-1683889521",
//       "15-1683981383",
//       "15-1683104914",
//       "15-1683957304",
//       "15-1683004152",
//       "15-1683887512",
//       "15-1683883098",
//       "15-1683611091",
//       "15-1683884028",
//       "15-1683956752",
//       "15-1683104774",
//       "15-1683887378",
//       "15-1683969751",
//       "15-1683882059",
//       "15-1683623663",
//       "15-1683695047",
//       "15-1683097404",
//       "15-1683888123",
//       "15-1683625923",
//       "15-1683612234",
//       "15-1683978464",
//       "15-1683630441",
//       "15-1683981732",
//       "15-1683611775",
//       "15-1682933754",
//       "15-1683892987",
//       "15-1683890638",
//       "15-1683891242",
//       "15-1683628780",
//       "15-1683010380",
//       "15-1683890382",
//       "15-1683969549",
//       "15-1683623254",
//       "15-1683624553"
//   ]
// }