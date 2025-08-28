import {
  Card,
  CardContent,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Table,
  TableBody,
  TableHead,
  TextField,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import axios from 'utils/axios.js';
import axiosInstance from 'utils/axios';
import { styled } from '@mui/material/styles';

// Update the import statement





;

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

const initialGear = [
  { type: '', name: '', group_name: '', channels: [] },
  // Add more initial rows as needed
];

export default function BasicGrid() {
  const [selectAll, setSelectAll] = useState(false);
  const [rsuId, setRsuId] = useState('');
  const [selectedRsuId, setSelectedRsuId] = useState(''); // selected cfg_id from menu option
  const [rsuCfgIds, setRsuCfgIds] = useState([]); //selected rsui id data
  const [isRequestSuccessful, setIsRequestSuccessful] = useState(false);
  const [response, setResponse] = useState([]); //json response
  const [filteredData, setFilteredData] = useState([]);
  const [filteredGearData, setFilteredGearData] = useState([]);
  const [filteredtblData, setFilteredTblData] = useState([]);
  const [cfgid, setCfcid] = useState({});
  const initialSelected = new Array(rows.length).fill(false);
  const [isSelected, setIsSelected] = useState(initialSelected);
  const [data, setData] = useState('');
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState([]);

  const [configuration, setConfiguration] = useState({});

  const [backupConfig, setBackupConfig] = useState({});

  let { device = {}, name, channels = [], gears = [], station = {}, cfg_id = "", rsu_id, ts = 0 } = configuration;

  const [unselect, setUnselect] = useState([]);
  const [selected, setSelected] = useState([]);


  const [gearss, setGear] = useState(initialGear);



  const addGear = () => {
    setGear([...gear, { type: '', name: '', group_name: '', channels: [] }]);
  };

  const deleteRow = (indx) => {

    setConfiguration({ ...configuration, gears: gears.filter((gear, index) => index !== indx) });
  };




  const dev = filteredData?.device || {};
  const gear = filteredData?.gears || {};
  const time = filteredData?.ts || {};
  const devstation = filteredData?.station || {};

  const humanTime = new Date(time * 1000).toLocaleString();


  useEffect(() => {

    const loadData = async () => {
      if (Object.keys(configuration).length > 0 && Object.keys(backupConfig).length > 0) {
        await addChannels(device['n_digital_channels'], 0, "DC", 100)
        await addChannels(device['n_current_channels'], 100, "CC", 200);
        await addChannels(device['n_voltage_channels'], 200, "VC", 300);

        await addChannels(device['n_voltage_logger_channels'], 380, "DC", 420)
        await addChannels(device['n_current_logger_channels'], 340, "CC", 380);
        await addChannels(device['n_digtal_logger_channels'], 300, "VC", 340);

      }
    }
    loadData();


  }, [name]);

  const handleRsuId = (event) => {
    setRsuId(event.target.value);
  };

  const fetchDeviceConfigurations = async () => {
    setIsRequestSuccessful(true);
    try {

      const rsuIdToSend = `RSU_${rsuId}`;
      const payload = {
        rsuid: rsuIdToSend
      };
      const response = await axios.post('/devconfig/allbyRsu', payload);
      const apiData = response.data;
      // console.log("apiData",apiData)


      const rsuCfgIds = [];

      Object.values(apiData).forEach(value => {
        console.log(value.cfg_id);

        rsuCfgIds.push(value.cfg_id);
      });

      setRsuCfgIds(rsuCfgIds);
debugger;
      if (selectedRsuId === '' && rsuCfgIds.length > 0) {
        setSelectedRsuId(rsuCfgIds[0]);
        const response = await axios.post('/devconfig/getconfigurationbyid', { cfgid: rsuCfgIds[0] });
        console.log("load", response.data.data[rsuCfgIds[0]]);
        setConfiguration(response.data.data[rsuCfgIds[0]]);
        let channels = response.data.data[rsuCfgIds[0]].channels;
        channels = channels.map((channel => {
          let pin = "DC" + (parseInt(channel.id) + 1);
          if (channel.id >= 200)
            pin = "VC" + (parseInt(channel.id) % 200 + 1);
          else if (channel.id >= 100)
            pin = "CC" + (parseInt(channel.id) % 100 + 1);

          return { ...channel, pin: pin, isSelected: true };

        }))
        setConfiguration({ ...response.data.data[rsuCfgIds[0]], channels: channels });
        setBackupConfig({ ...response.data.data[rsuCfgIds[0]], channels: channels });
      }


      // const updatedConfigurations = [...deviceConfigurations];

      // const rsuCfgIds = apiData;
      // setRsuCfgIds(rsuCfgIds);

      // const cfg_id = apiData;
      // setCfcid(cfg_id);

      const jsonResponse = JSON.stringify(response.data);
      setResponse(jsonResponse);
    } catch (error) {
      console.error('Error fetching device configurations:', error);
    }
    setIsRequestSuccessful(false);
  };

  const handleRsuIdChange1 = async (event) => {
    // alert("test")
    debugger;
    setCfcid(event.target.value);
    const selectedValue = event.target.value;
    setSelectedRsuId(selectedValue);

    const response = await axios.post('/devconfig/getconfigurationbyid', { cfgid: selectedValue });
    console.log("load", response.data.data[selectedValue]);
    let channels = response.data.data[selectedValue].channels;
    channels = channels.map((channel => {
      let pin = "DC" + (parseInt(channel.id) + 1);
      if (channel.id >= 200)
        pin = "VC" + (parseInt(channel.id) % 200 + 1);
      else if (channel.id >= 100)
        pin = "CC" + (parseInt(channel.id) % 100 + 1);

      return { ...channel, pin: pin, isSelected: true };

    }))
    setConfiguration({ ...response.data.data[selectedValue], channels: channels });
    setBackupConfig({ ...response.data.data[selectedValue], channels: channels })





    // const rowInputData = cfgid && cfgid[selectedValue];
    // const rowInputData = [selectedValue];
    // setFilteredData(rowInputData);
    // var config_list = [];
    // rowInputData.channels.forEach((data) => {
    //   // console.log('rowinput ' + JSON.stringify(data.id));
    //   if (data.id >= 0 && data.id < 100) {
    //     // const index = data.id;
    //     var updatedConfigurations = {
    //       pin: `DC${data.id + 1}`,

    //       name: data.name,
    //       meas_type: data.meas_type,
    //       divider_ratio: data.divider_ratio,
    //       calibration: data.calibration,
    //       zero_offset: data.zero_offset,
    //       unit: data.unit,
    //       channel_id: data.id
    //     };
    //     config_list.push(updatedConfigurations);
    //   } else if (data.id >= 100 && data.id <= 200) {
    //     const index = 99 + (data.id - 100);
    //     updatedConfigurations = {
    //       pin: `CC${data.id - 99}`,
    //       name: data.name,
    //       meas_type: data.meas_type,
    //       divider_ratio: data.divider_ratio,
    //       calibration: data.calibration,
    //       zero_offset: data.zero_offset,
    //       unit: data.unit,
    //       channel_id: index
    //     };
    //     config_list.push(updatedConfigurations);
    //   } else {
    //     const index = 199 + (data.id - 200);
    //     updatedConfigurations = {
    //       pin: `VC${data.id - 199}`,
    //       name: data.name,
    //       meas_type: data.meas_type,
    //       divider_ratio: data.divider_ratio,
    //       calibration: data.calibration,
    //       zero_offset: data.zero_offset,
    //       Unit: data.unit,
    //       channel_id: index
    //     };
    //     config_list.push(updatedConfigurations);
    //   }
    // });

    // // setDeviceConfigurations(config_list);

    // var tbl_list = [];

    // if (rows.length > 0) {
    //   rows.map((row) => {
    //     var channel = '';
    //     var tbl_obj = {};
    //     if (config_list.length > 0) {
    //       try {
    //         if (row.pin === 'CC1') {
    //           // debugger; // eslint-disable-line no-debugger
    //         }

    //         channel = findArrayElementByTitle(config_list, row.pin);
    //       } catch (error) {
    //         console.log(error);
    //       }
    //     }

    //     if (channel == '' || channel === undefined) {
    //       tbl_obj.pin = row.pin;
    //       tbl_obj.name = row.name;
    //       tbl_obj.meas_type = row.meas_type;
    //       tbl_obj.divider_ratio = row.divider_ratio;
    //       tbl_obj.calibration = row.calibration;
    //       tbl_obj.zero_offset = row.zero_offset;
    //       tbl_obj.unit = row.unit;
    //       tbl_obj.isSelected = "";
    //     } else {
    //       tbl_obj.pin = row.pin || '';
    //       tbl_obj.name = channel.name || '';
    //       tbl_obj.meas_type = channel.meas_type || '';
    //       tbl_obj.divider_ratio = channel.divider_ratio || '';
    //       tbl_obj.calibration = channel.calibration || '';
    //       tbl_obj.zero_offset = channel.zero_offset || '';
    //       tbl_obj.unit = channel.unit || '';
    //       tbl_obj.isSelected = "true";
    //     }

    //     tbl_list.push(tbl_obj);
    //   });

    //   setSelected(tbl_list.filter(tbl => tbl.isSelected === "true"))
    //   setUnselect(tbl_list.filter(tbl => tbl.isSelected === ""))

    //   setFilteredTblData(tbl_list);
    //   console.log(filteredtblData)
    // }
  };

  function findArrayElementByTitle(array, title) {
    return array.find((element) => {
      return element.pin === title;
    });
  }

  const handleSelectAllChange = (event) => {
    const { checked } = event.target;
    setSelectAll(checked);
    setIsSelected(new Array(rows.length).fill(checked));
  };

  const handleRowSelect = (event, id, index) => {
    // const { checked } = event.target;
    // const updatedSelected = [...isSelected];
    // updatedSelected[index] = checked;
    // setIsSelected(updatedSelected);
    console.log(event.target);

    if (event.target.checked) {

      setUnselect([...unselect, id])
    }
    else {
      setUnselect(unselect.filter(val => val !== id))
      gears = gears.map(gear => {
        gear.channels = gear.channels.filter(val => val !== id);
        return gear;
      });
      console.log("gears", gears);

    }

    channels[index][event.target.name] = !channels[index][event.target.name];
    setConfiguration({ ...configuration, channels: channels, gears: gears });
  };

  const handleInputChange = (event, index, field) => {
    const { value } = event.target;
    // eslint-disable-next-line no-debugger
    // debugger;
    const updatedChannels = [...filteredData.channels];
    updatedChannels[index] = {
      ...updatedChannels[index],
      [field]: value
    };
    setFilteredData({ channels: updatedChannels });
  };
  // const handleGearChange = (event, index, field) => {
  //   const { value } = event.target;
  //   // eslint-disable-next-line no-debugger
  //   // debugger;
  //   const updatedChannels = [...filteredGearData.channels];
  //   updatedChannels[index] = {
  //     ...updatedChannels[index],
  //     [field]: value
  //   };
  //   setFilteredGearData({ channels: updatedChannels });
  // };
  const handleGearChange = (event, index) => {
    // const { value } = event.target;

    // Make a copy of the filteredGearData.channels array
    // const updatedChannels = [...filteredGearData.channels];

    // Update the specific channel at the given index with the new field value
    // updatedChannels[index] = {
    //   ...updatedChannels[index],
    //   [field]: value
    // };

    // Update the filteredGearData state with the updated channels array
    // setFilteredGearData((prevState) => ({
    //   ...prevState,
    //   channels: updatedChannels
    // }));
    gears[index][event.target.name] = event.target.value;
    setConfiguration({ ...configuration, gears: gears });




  };



  const handleChange = (e) => {
    setConfiguration({ ...configuration, [e.target.name]: e.target.value });
  };
  const handleChannelsChange = (e, index) => {
    console.log(e.target.name, index);
    let channels1 = channels;
    channels1[index][e.target.name] = e.target.value;
    setConfiguration({ ...configuration, channels: channels1 });
  };
  const handleStationChange = (e) => {
    station[e.target.name] = e.target.value;
    setConfiguration({ ...configuration, station: station });
  };



  const handledDeviceChange = (e) => {




    console.log(e.target.name);
    device[e.target.name] = e.target.value;
    setConfiguration({ ...configuration, device: device });


    if (e.target.name === 'n_current_channels')
      addChannels(e.target.value, 100, 'CC', 200);

    else if (e.target.name === 'n_digital_channels')
      addChannels(e.target.value, 0, 'DC', 100);

    else if (e.target.name === 'n_voltage_channels')
      addChannels(e.target.value, 200, 'VC', 300);

    else if (e.target.name === 'n_voltage_logger_channels')
      addChannels(e.target.value, 380, 'LVC', 420);

    else if (e.target.name === 'n_current_logger_channels')
      addChannels(e.target.value, 340, 'LCC', 380);

    else if (e.target.name === 'n_digtal_logger_channels')
      addChannels(e.target.value, 300, 'LDC', 340);



  }



  const addChannels = async (noOfChannels, startVal, prefix, endVal) => {


    return new Promise(resolve => {

      const map = {};
      let channels2 = []
      backupConfig.channels.filter(channel => channel.id >= startVal && channel.id < endVal).forEach((channel, index) => map[channel.id] = channel);

      const remainingChannels = channels.filter(channel => channel.id < startVal || channel.id >= endVal);

      for (let i = parseInt(startVal); i < parseInt(noOfChannels) + startVal; i++) {
        if (map.hasOwnProperty(i))
          channels2.push(map[i])
        else
          channels2.push({ id: i, pin: prefix + (i - startVal + 1), isSelected: false })
      }
      setConfiguration({ ...configuration, channels: [...channels2, ...remainingChannels].sort((o1, o2) => parseInt(o1.id) - parseInt(o2.id)) });
      channels = [...channels2, ...remainingChannels].sort((o1, o2) => parseInt(o1.id) - parseInt(o2.id));

      return resolve();

    });


  }





  const addRow = () => {
    gears.push({ type: 0 });
    setConfiguration({ ...configuration, gears });
  };

  const handleChannelSelection = (event, row) => {
    // if (event.target.checked) {
    //   setSelectedChannels((prevSelectedChannels) => [...prevSelectedChannels, channel]);
    // }
    // } else {

    // }
    console.log(event.target);
    if (event.target.name === 'remove') {

      setSelectedChannels({ ...selectedChannels, channels: selectedChannels.channels.filter(channel => channel !== row) });
      gears[selectedChannels.index].channels = selectedChannels.channels.filter(channel => channel !== row);
      setUnselect([...unselect, row]);
    }
    else if (event.target.name === 'add') {



      setSelectedChannels({ ...selectedChannels, channels: [...selectedChannels.channels, row] });
      gears[selectedChannels.index].channels = [...selectedChannels.channels, row];
      setUnselect(unselect.filter(val => val !== row));
    }

    setConfiguration({ ...configuration, gears });


  };

  const openChannelPopup = (event, index, channel) => {

    console.log(channel);
    // debugger;
    setSelectedChannels({ index: index, channels: channel || [] });
    //  console.log("selectedChannels"+selectedChannels);


    // if (event.target.checked) {
    //   setSelectedChannels((prevSelectedChannels) => [...prevSelectedChannels, channel]);
    // } else {

    // }
    setOpenPopup(true);

  };


  const closeChannelPopup = () => {
    setOpenPopup(false);
  };

  // console.log(filteredtblData);
  console.log('gear ' + JSON.stringify(gear));
  // console.log(handleChannelSelection);
  // console.log(humanTime);
  console.log(unselect);

  console.log(selected, response, gearss, addGear);


  const CustomTableCell = ({ row }) => {

    console.log(row);


    if (row > 379)
      return <TableCell>LVC{parseInt(row) - 380 + 1}</TableCell>;
    else if (row >= 340)
      return <TableCell>LCC{parseInt(row) - 340 + 1}</TableCell>;
    else if (row >= 300)
      return <TableCell>LDC{parseInt(row) - 300 + 1}</TableCell>;
    else if (row >= 200)
      return <TableCell>VC{parseInt(row) - 200 + 1}</TableCell>;
    else if (row >= 100)
      return <TableCell>CC{parseInt(row) - 100 + 1}</TableCell>;

    return <TableCell>DC{parseInt(row) + 1}</TableCell>;

  }

  const handleSubmit = () => {

    channels = channels.filter(channel => channel.isSelected);

    setConfiguration({ ...configuration, channels: channels });

    ts = Math.floor(Date.now() / 1000);
    cfg_id = cfg_id.substring(0, cfg_id.indexOf('-')) + "-" + ts;

    console.log({ ...configuration, channels: channels, cfg_id: cfg_id, ts: ts });



  }

  return (
    <Card>
      <CardContent>
        <Box sx={{ flexGrow: 1 }}>
          <Typography sx={{ fontWeight: 'bold', textAlign: 'right' }}>
            <Button variant="contained" color="primary" sx={{ marginBottom: '20px' }} onClick={handleSubmit}>
              Save Configuration
            </Button>
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sx={{ border: '1px solid gray', borderRadius: '5px', paddingBottom: '10px' }}>
              <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                  <Grid item xs={3}>
                    <Item>
                      <Typography style={{ color: 'black', fontWeight: 'bold', marginBottom: '5px' }}>Device Configurations:</Typography>
                      <div style={{ position: 'relative' }}>
                        <TextField id="rsuId" label="Enter RSU ID" variant="outlined" value={rsuId} onChange={handleRsuId} />
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={fetchDeviceConfigurations}
                          disabled={isRequestSuccessful}
                          style={{ position: 'absolute', right: '0', height: '100%' }}
                        >
                          Go
                        </Button>
                      </div>
                    </Item>
                  </Grid>
                  <Grid item xs={3}>
                    <Item>
                      <Typography style={{ color: 'black', fontWeight: 'bold', marginBottom: '5px' }}>Available Configurations:</Typography>
                      <FormControl variant="outlined" fullWidth>
                        <InputLabel id="rsu-label">Select RSU ID</InputLabel>
                        <Select
                          labelId="rsu-label"
                          id="rsu-select"
                          label="Select RSU ID"
                          value={selectedRsuId}
                          onChange={handleRsuIdChange1}
                        >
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
                      <TextField id="outlined-basic" label="Job Status" variant="outlined" />
                    </Item>
                  </Grid>
                  <Grid item xs={3}>
                    <Item>
                      <Typography style={{ color: 'black', fontWeight: 'bold', marginBottom: '5px' }}>Date Time</Typography>
                      <TextField id="outlined-basic" variant="outlined" type="text" value={ts ? new Date(ts * 1000).toISOString() : ""} />
                    </Item>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
            <Grid container>
              <Grid item md={2}>

                <Grid item md={12} style={{ maxHeight: '500px', overflow: 'auto', width: '300px', marginTop: '20px' }}>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Configuration name:</Typography>
                      <TextField
                        id="Configuration_name"
                        name='name'
                        variant="outlined"
                        style={{ width: '100%', color: 'black' }}
                        value={name || ''}
                        onChange={handleChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Station name:</Typography>
                      <TextField
                        id="Station_name"
                        name='name'
                        variant="outlined"
                        style={{ width: '100%' }}
                        value={station.name || ''}
                        onChange={handleStationChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Station code:</Typography>
                      <TextField
                        id="Station_code"
                        name='code'
                        variant="outlined"
                        style={{ width: '100%' }}
                        value={station.code || ''}
                        onChange={handleStationChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Location code:</Typography>
                      <TextField
                        id="Location_code"
                        variant="outlined"
                        name='loc_code'
                        code='loc_code'
                        style={{ width: '100%' }}
                        value={station.loc_code || ''}
                        onChange={handleStationChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Device name:</Typography>
                      <TextField
                        id="Device_name"
                        name='rsu_id'
                        variant="outlined"
                        style={{ width: '100%' }}
                        value={rsu_id || ''}
                        onChange={handleChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Digital channel sampling rate (?):</Typography>
                      <TextField
                        id="Digital_channel_sampling_rate"
                        variant="outlined"
                        name='digital_fs'
                        style={{ width: '100%' }}
                        value={device.digital_fs || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Current channel sampling rate (?):</Typography>
                      <TextField
                        id="Current_channel_sampling_rate"
                        variant="outlined"
                        name='current_fs'
                        style={{ width: '100%' }}
                        value={device.current_fs || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Voltage channel sampling rate (?):</Typography>
                      <TextField
                        id="Voltage_channel_sampling_rate"
                        variant="outlined"
                        name='voltage_fs'
                        style={{ width: '100%' }}
                        value={device.voltage_fs || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Current channel logging threshold (%):</Typography>
                      <TextField
                        id="Current_channel_logging_threshold"
                        variant="outlined"
                        name='current_log_thr'
                        style={{ width: '100%' }}
                        value={device.current_log_thr || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Voltage channel logging threshold (%):</Typography>
                      <TextField
                        id="Voltage_channel_logging_threshold"
                        variant="outlined"
                        name='voltage_log_thr'
                        style={{ width: '100%' }}
                        value={device.voltage_log_thr || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Number of digital channels:</Typography>
                      {/* <TextField
                        id="Number of digital channels"
                        variant="outlined"
                        name='n_digital_channels'
                        style={{ width: '100%' }}
                        value={device.n_digital_channels || ''}
                        onChange={handledDeviceChange}
                      /> */}
                      <Select
                        id="Number of digital channels"
                        variant="outlined"
                        name='n_digital_channels'
                        style={{ width: '100%' }}
                        value={device.n_digital_channels || 0}
                        onChange={handledDeviceChange}
                      >
                        {Array.from({ length: 100 }, (_, index) => index).map((val, index) => (
                          <MenuItem key={index} value={val}>{val}</MenuItem>
                        ))}
                      </Select>
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Number of current channels:</Typography>
                      {/* <TextField
                        id="Number_of_current_channels"
                        variant="outlined"
                        name='n_current_channels'
                        style={{ width: '100%' }}
                        value={device.n_current_channels || ''}
                        onChange={handledDeviceChange}
                      /> */}
                      <Select
                        id="Number_of_current_channels"
                        variant="outlined"
                        name='n_current_channels'
                        style={{ width: '100%' }}
                        value={device.n_current_channels || 0}
                        onChange={handledDeviceChange}
                      >
                        {Array.from({ length: 100 }, (_, index) => index).map((val, index) => (
                          <MenuItem key={index} value={val}>{val}</MenuItem>
                        ))}
                      </Select>
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Number of voltage channels:</Typography>
                      {/* <TextField
                        id="Number_of_voltage_channels"
                        variant="outlined"
                        name='n_voltage_channels'
                        style={{ width: '100%' }}
                        value={device.n_voltage_channels || ''}
                        onChange={handledDeviceChange}
                      /> */}
                      <Select
                        id="Number_of_voltage_channels"
                        variant="outlined"
                        name='n_voltage_channels'
                        style={{ width: '100%' }}
                        value={device.n_voltage_channels || 0}
                        onChange={handledDeviceChange}
                      >
                        {Array.from({ length: 100 }, (_, index) => index).map((val, index) => (
                          <MenuItem key={index} value={val}>{val}</MenuItem>
                        ))}
                      </Select>
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>

                      <Checkbox
                        checked={device.enl_raillogr}
                        name='enl_raillogr'
                        onChange={(e) => {
                          device.enl_raillogr = (!device.enl_raillogr)
                            ; setConfiguration({ ...configuration, device: device })
                        }}
                        inputProps={{ 'aria-label': 'controlled' }}
                      />
                      <Typography sx={{ color: 'black' }}>Enable logging on external data logger</Typography>

                    </Box>
                  </Item>
                  {
                    device.enl_raillogr &&
                    <>

                      <Item>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography sx={{ color: 'black' }}>Number of Digital Logger Channels:</Typography>
                          {/* <TextField
                            id="Number_of_Digital_Logger_Chanels"
                            variant="outlined"
                            name='n_digtal_logger_channels'
                            style={{ width: '100%' }}
                            value={device.n_digtal_logger_channels || 0}
                            onChange={handledDeviceChange}
                          /> */}
                          <Select
                            id="Number_of_Digital_Logger_Chanels"
                            variant="outlined"
                            name='n_digtal_logger_channels'
                            style={{ width: '100%' }}
                            value={device.n_digtal_logger_channels || 0}
                            onChange={handledDeviceChange}
                          >
                            {Array.from({ length: 40 }, (_, index) => index).map((val, index) => (
                              <MenuItem key={index} value={val}>{val}</MenuItem>
                            ))}
                          </Select>
                        </Box>
                      </Item>
                      <Item>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography sx={{ color: 'black' }}>Number of Current Logger Channels:</Typography>
                          {/* <TextField
                            id="Number_of_Current_Logger_Chanels"
                            variant="outlined"
                            name='n_current_logger_channels'
                            style={{ width: '100%' }}
                            value={device.n_current_logger_channels || 0}
                            onChange={handledDeviceChange}
                          /> */}
                          <Select
                            id="Number_of_Current_Logger_Chanels"
                            variant="outlined"
                            name='n_current_logger_channels'
                            style={{ width: '100%' }}
                            value={device.n_current_logger_channels || 0}
                            onChange={handledDeviceChange}
                          >
                            {Array.from({ length: 40 }, (_, index) => index).map((val, index) => (
                              <MenuItem key={index} value={val}>{val}</MenuItem>
                            ))}
                          </Select>
                        </Box>
                      </Item>
                      <Item>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography sx={{ color: 'black' }}>Number of Voltage Logger Channels:</Typography>
                          {/* <TextField
                            id="Number_of_Voltage_Logger_Chanels"
                            variant="outlined"
                            name='n_voltage_logger_channels'
                            style={{ width: '100%' }}
                            value={device.n_voltage_logger_channels ||0}
                            onChange={handledDeviceChange}
                          /> */}
                          <Select
                            id="Number_of_Voltage_Logger_Chanels"
                            variant="outlined"
                            name='n_voltage_logger_channels'
                            style={{ width: '100%' }}
                            value={device.n_voltage_logger_channels || 0}
                            onChange={handledDeviceChange}
                          >
                            {Array.from({ length: 40 }, (_, index) => index).map((val, index) => (
                              <MenuItem key={index} value={val}>{val}</MenuItem>
                            ))}
                          </Select>
                        </Box>
                      </Item>


                    </>
                  }
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>AC frequency:</Typography>
                      <TextField
                        id="AC_frequency"
                        variant="outlined"
                        name='ac_frequency'
                        style={{ width: '100%' }}
                        value={device.ac_frequency || 0}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Cloud connection interval (second):</Typography>
                      <TextField
                        id="Cloud_connection_interval"
                        variant="outlined"
                        name='connection_interval'
                        style={{ width: '100%' }}
                        value={device.connection_interval || 0}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Maximum connection interval (second):</Typography>
                      <TextField
                        id="Maximum_connection_interval"
                        variant="outlined"
                        name='maxconnection_interval'
                        style={{ width: '100%' }}
                        value={device.maxconnection_interval || 0}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>

                      <Checkbox
                        checked={device.report_only_on_buf_full || false}
                        name='report_only_on_buf_full'
                        onChange={(e) => {
                          device[e.target.name] = (!device[e.target.name])
                            ; setConfiguration({ ...configuration, device: device })
                        }}
                        inputProps={{ 'aria-label': 'controlled' }}
                      />
                      <Typography sx={{ color: 'black' }}>Report to cloud when buffer is full</Typography>

                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Message buffer size (KB):</Typography>
                      <TextField
                        id="Message_buffer_size"
                        variant="outlined"
                        name='buffer_size'
                        style={{ width: '100%' }}
                        value={device.buffer_size || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>NTP IP:</Typography>
                      <TextField
                        id="NTP_IP"
                        variant="outlined"
                        name='ntp_ip'
                        style={{ width: '100%' }}
                        value={device.ntp_ip || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>NTP Port:</Typography>
                      <TextField
                        id="NTP_Port"
                        variant="outlined"
                        name='ntp_port'
                        style={{ width: '100%' }}
                        value={device.ntp_port || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>

                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Event Logging Server</Typography>
                      <RadioGroup
                        aria-label="options"
                        name="data_ser"
                        value={device.data_ser||''}
                        onChange={handledDeviceChange}
                      >
                        <FormControlLabel style={{display:"inline"}} value="1" control={<Radio />} label="AWS" />
                        <FormControlLabel style={{display:"inline"}} value="2" control={<Radio />} label="Local" />
                      </RadioGroup>
                    </Box>
                  </Item>


                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>IP</Typography>
                      <TextField
                        id="NTP_Port"
                        variant="outlined"
                        name='data_ser_ip'
                        style={{ width: '100%' }}
                        value={device.data_ser_ip || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  


                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Port</Typography>
                      <TextField
                        id="NTP_Port"
                        variant="outlined"
                        name='data_ser_port'
                        style={{ width: '100%' }}
                        value={device.data_ser_port || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>

                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Username</Typography>
                      <TextField
                        id="NTP_Port"
                        variant="outlined"
                        name='data_ser_usr'
                        style={{ width: '100%' }}
                        value={device.data_ser_usr || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Password</Typography>
                      <TextField
                        id="NTP_Port"
                        variant="outlined"
                        name='data_ser_pass'
                        style={{ width: '100%' }}
                        value={device.data_ser_pass || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>

                  <Item>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography sx={{ color: 'black' }}>Debug Level:</Typography>
                          {/* <TextField
                            id="Number_of_Voltage_Logger_Chanels"
                            variant="outlined"
                            name='n_voltage_logger_channels'
                            style={{ width: '100%' }}
                            value={device.n_voltage_logger_channels ||0}
                            onChange={handledDeviceChange}
                          /> */}
                          <Select
                            id="dev_log_lvl"
                            variant="outlined"
                            name='dev_log_lvl'
                            style={{ width: '100%' }}
                            value={device.dev_log_lvl || 0}
                            onChange={handledDeviceChange}
                          >
                            <MenuItem key={0} value={0}>None</MenuItem>
                            <MenuItem key={1} value={1}>Error</MenuItem>
                            <MenuItem key={2} value={2}>Info</MenuItem>
                            <MenuItem key={3} value={3}>Debug</MenuItem>
                            
                          </Select>
                        </Box>
                      </Item>


                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Time update interval (minutes):</Typography>
                      <TextField
                        id="Time_update_interval"
                        variant="outlined"
                        name='time_updt_inter'
                        style={{ width: '100%' }}
                        value={device.time_updt_inter || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>Time update interval from NTP (minutes):</Typography>
                      <TextField
                        id="Time_update_interval_from_NTP"
                        variant="outlined"
                        name='time_qlts_updt_inter'
                        style={{ width: '100%' }}
                        value={device.time_qlts_updt_inter || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>GPS location update interval (minutes):</Typography>
                      <TextField
                        id="GPS_location_update_interval"
                        variant="outlined"
                        name='loc_gnss_updt_inter'
                        style={{ width: '100%' }}
                        value={device.loc_gnss_updt_inter || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>External logger connection interval (minutes):</Typography>
                      <TextField
                        id="External_logger_connection_interval"
                        variant="outlined"
                        name='logr_conn_inter'
                        style={{ width: '100%' }}
                        value={device.logr_conn_inter || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                  <Item>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ color: 'black' }}>External data logger ID:</Typography>
                      <TextField
                        id="External_data_logger_ID"
                        variant="outlined"
                        name='logr_rtu_id'
                        style={{ width: '100%' }}
                        value={device.logr_rtu_id || ''}
                        onChange={handledDeviceChange}
                      />
                    </Box>
                  </Item>
                </Grid>

              </Grid>
              <Grid item md={10}>
                <Box sx={{ flexGrow: 1, border: '1px solid gray', marginTop: '10px', borderRadius: '5px' }}>
                  <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>


                      <Grid item xs={12} style={{ marginTop: '20px' }}>
                        <Paper sx={{ width: '100%', marginTop: '25px', }}>
                          <TableContainer stickyHeader component={Paper} style={{ overflow: 'auto', height: '500px' }}>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
                              Channels
                            </Typography>
                            <Table sx={{ width: "150rem" }} stickyHeader aria-label="sticky table"  >
                              <TableHead>
                                <TableRow>
                                  <TableCell style={{ position: "sticky" }} >
                                    <Checkbox checked={selectAll} onChange={handleSelectAllChange} />
                                  </TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Pin</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Name</TableCell>
                                  <TableCell style={{ position: "sticky", width: "170px" }} align="center">Measurement Type</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Divider Ratio</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Calibration</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Zero Offset</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Unit</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Fault</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Max FV</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Min FV</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Source Id</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Destination Id</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Port No.</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Sequence No.</TableCell>
                                  <TableCell style={{ position: "sticky", width: "150px" }} align="center">Channel No.</TableCell>
                                  <TableCell style={{ position: "sticky", width: "250px" }} align="center">Event Logging Threshold</TableCell>

                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {channels.map((channel, index) => {
                                  return (
                                    <TableRow key={index}>
                                      <TableCell>
                                        <Checkbox checked={channel.isSelected} name='isSelected' onChange={(event) => handleRowSelect(event, channel.id, index)} />
                                      </TableCell>
                                      <TableCell align="center">{channel.pin}</TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='name'
                                            key={index}
                                            value={channel.name || ''}
                                            onChange={(e) => handleChannelsChange(e, index)}
                                            fullWidth
                                          />
                                        ) : (
                                          channel.name || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='meas_type'
                                            value={channel.meas_type || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.meas_type || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='divider_ratio'
                                            value={channel.divider_ratio || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.divider_ratio || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='calibration'
                                            value={channel.calibration || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.calibration || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='zero_offset'
                                            value={channel.zero_offset || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.zero_offset || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='unit'
                                            value={channel.unit || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.unit || ''
                                        )}
                                      </TableCell>

                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='fault'
                                            value={channel.fault || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.fault || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='maxfv'
                                            value={channel.maxfv || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.maxfv || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='minfv'
                                            value={channel.minfv || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.minfv || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center" style={{ width: "100px" }}>
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='sourceId'
                                            value={channel.sourceId || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.sourceId || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center" >
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='dest_id'
                                            value={channel.dest_id || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.dest_id || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='port_no'

                                            value={channel.port_no || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.port_no || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='sequence_no'
                                            value={channel.sequence_no || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.sequence_no || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='channel_no'
                                            value={channel.channel_no || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.channel_no || ''
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {channel.isSelected ? (
                                          <TextField
                                            type="text"
                                            name='log_thres'
                                            value={channel.channel_no || ''}
                                            onChange={(event) => handleChannelsChange(event, index)}
                                          />
                                        ) : (
                                          channel.log_thres || ''
                                        )}
                                      </TableCell>
                                    </TableRow>
                                  );
                                })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Paper>
                      </Grid>
                    </Grid>
                  </Box>
                </Box>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <TableContainer sx={{ marginTop: '40px' }}>
                <Grid container padding={"20px 0 20px 0"}>
                  <Grid item md={2}>

                    <Button variant="outlined" color="primary" onClick={addRow}>
                      Add Row
                    </Button>
                  </Grid>
                  <Grid md={8}>

                    <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
                      Gears
                    </Typography>

                  </Grid>
                </Grid>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Gear Type</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Group Name</TableCell>
                      <TableCell>Assign Channels</TableCell>
                      <TableCell>Delete</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {
                      gears.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell>
                            <Select
                              value={row.type}
                              id="gearType"
                              name='type'
                              onChange={(event) => handleGearChange(event, index)}
                              variant="outlined"
                              sx={{ minWidth: '300px' }}
                            >
                              <MenuItem value="0">Point Machine</MenuItem>
                              <MenuItem value="1">Track Circuit - Track Relay</MenuItem>
                              <MenuItem value="2">Track Circuit - Track Feed</MenuItem>
                              <MenuItem value="3">LED Signal</MenuItem>
                              <MenuItem value="4">Axle Counter</MenuItem>
                              <MenuItem value="5">LC Gate</MenuItem>
                              {/* Add more menu items as needed */}
                            </Select>
                          </TableCell>

                          <TableCell>
                            <TextField
                              type="text"
                              value={row.name}
                              name="name"
                              label="Name"
                              variant="outlined"
                              onChange={(event) => handleGearChange(event, index)}
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              type="text"
                              value={row.group_name}
                              name="group_name"
                              label="Group Name"
                              variant="outlined"
                              onChange={(event) => handleGearChange(event, index)}
                            />
                          </TableCell>
                          <TableCell>
                            <Button variant="outlined" color="primary" onClick={(event) => openChannelPopup(event, index, row.channels)}>
                              View Channels
                            </Button>
                          </TableCell>
                          <TableCell>
                            <IconButton onClick={() => deleteRow(index)}>Delete</IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Dialog open={openPopup} onClose={closeChannelPopup} maxWidth="md">

                <DialogContent>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <DialogTitle>Select Channels</DialogTitle>
                      <Item>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>Selected</TableCell>
                              <TableCell>Channel</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {
                              selectedChannels.channels && selectedChannels.channels.map((row, index) => {
                                // let label = "";
                                // let cId = 0;

                                // if (row >= 0 && row < 100) {
                                //   label = "DC";
                                //   cId = row + 1;
                                // } else if (row >= 100 && row <= 200) {
                                //   label = "CC";
                                //   cId = row - 100 + 1;
                                //   row - 1;
                                // } else if (row >= 200 && row <= 299) {
                                //   label = "VC";
                                //   cId = row - 200 + 1;
                                // }

                                return (
                                  <TableRow key={index}>
                                    <TableCell>
                                      <Checkbox
                                        checked="true"
                                        name='remove'
                                        onChange={(event) => handleChannelSelection(event, row)}
                                      />
                                    </TableCell>
                                    <CustomTableCell row={row} />
                                  </TableRow>
                                );
                              })}
                          </TableBody>
                        </Table>
                      </Item>
                    </Grid>
                    <Grid item xs={6}>
                      <DialogTitle>UnSelect Channels</DialogTitle>
                      <Item>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>Selected</TableCell>
                              <TableCell>Channel</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {Array.isArray(unselect) &&
                              unselect.map((row, index) => (
                                <TableRow key={index}>
                                  <TableCell>
                                    <Checkbox
                                      checked=""
                                      name='add'
                                      onChange={(event) => handleChannelSelection(event, row)}
                                    />
                                  </TableCell>
                                  <CustomTableCell row={row} />
                                </TableRow>
                              ))}
                          </TableBody>
                        </Table>
                      </Item>
                    </Grid>

                  </Grid>

                </DialogContent>
                <DialogActions>
                  <Button onClick={closeChannelPopup} color="primary">
                    Cancel
                  </Button>
                  {/* <Button onClick={updateChannels} color="primary">
                        Update
                     </Button> */}
                </DialogActions>
              </Dialog>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
}
