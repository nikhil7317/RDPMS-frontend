import {
  Button,
  Card,
  IconButton,
  ListItemSecondaryAction,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from '@mui/material';
import { MenuItem, Select } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { getlatestsignal,getALLRSUData, getRsuconfig, getRsuid,getLineGraphData,getLineGraphTrendData } from '_api/rsuAPI';

import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'; // Replace 'date-fns' with your preferred date library
import Box from '@mui/material/Box';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CircularProgress from '@mui/material/CircularProgress';
import ClearIcon from '@mui/icons-material/Clear';
import CurrentTimeLineChart from './pointmachinegraph';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import Paper from '@mui/material/Paper';
import SquareIcon from '@mui/icons-material/Square';
import TrafficTwoToneIcon from '@mui/icons-material/TrafficTwoTone';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

//import TextField from '@mui/material/TextField';

// import ListItemAvatar from '@mui/material/ListItemAvatar';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary
}));

export default function SignalRealTime() {
  let  _apiresponse ;
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [endcalendarOpen, setEndCalendarOpen] = useState(false);
  const [combinedData, setCombinedData] = useState([]);
  // const [combinedGraphData, setGraphCombinedData] = useState([]);
  const [voltageData, setVoltageData] = useState([]);
  const [channelsData, setChannelData] = useState([]);
  const [signal, setSignal] = useState(-1);
  const [trend, setTrend] = useState(-1);
  const [selected, setSelected] = useState(0);
  const [selectedChannel, setSelectedChannel] = useState('');

  const [amprData, setAmprData] = useState([]);
  const [selectedItem, setSelectedItem] = React.useState('');

  const [expofilter, setSelectednew] = React.useState('');

  // const [dense, setDense] = React.useState(false);
  // const [autoselect, setAutoselect] = useState([]);
  const [rsu_list, setRSUList] = useState('');
  const [allData, setAllData] = useState();
  const { userName } = "rahul.sharma";
  const [cartlist, setCartData] = useState({});
  const [loading, setLoading] = useState(true);
  //   const [loadinggrapgh, setLoadingGraph] = useState(true);
  const selectedStartDate = startDate;
  const selectedEndDate = endDate;
  const resetArray = () => {
    setVoltageData([]);
    setAmprData([]);
    setChannelData([]);
  };

  const handleRSUClick = (rsuId, index) => () => {
    // debugger;

    setSelectedItem(rsuId);

    resetArray();

    setSelected(index);
    // var vot = 0;
    // var amp = 0;
    var filter_Array = [];
    var voltArray = [];
    var ampArray = [];

    cartlist[rsuId] &&
      cartlist[rsuId].map((item) => {
        
        //   console.log(item,index);
        var channel = item.channels[0];
        if (channel.unit.toLowerCase() == 'v') {
          if (channel.meas_type == 1) {
            item.channel_name = channel.name + ' (Voltage) AC';
          } else {
            item.channel_name = channel.name + ' (Voltage) DC';
          }
        }
        if (channel.unit.toLowerCase() === 'a' || channel.unit.toLowerCase() === 'ma') {
          if (channel.meas_type == 1) {
            item.channel_name = channel.name + ' (Current) AC';
          } else {
            item.channel_name = channel.name + ' (Current) DC';
          }
          // item.channel_name = channel.name + " (Current)";
        }

        item.unit = channel.unit;
        item.maxfv = channel.maxfv.toFixed(2);
        item.rms1 = '';
        if (item.rms1 != '--') {
          item.rms1 = parseFloat(item.rms.toFixed(2));
        } else {
          item.rms1 = '--';
        }

        filter_Array.push(item);

        setChannelData((prevArray) => [...prevArray, item]);
        //console.log(JSON.stringify(channelsData))
      });

    var combinedDataArrayVoltage = filter_Array.filter((itemf) => itemf.unit.toLowerCase() === 'v');

    combinedDataArrayVoltage.map(function (itemv) {
      voltArray.push(itemv);
      // setVoltageData([...prevArray, itemv]);
    });
    // vot = voltArray.length;

    var combinedDataArrayAmp = filter_Array.filter((itema) => itema.unit.toLowerCase() === 'a' || itema.unit.toLowerCase() === 'ma');

    combinedDataArrayAmp.map(function (itema) {
      ampArray.push(itema);
    });
    //  amp = ampArray.length;

    // Pad arrays to match the length
    const maxLen = Math.max(voltArray.length, ampArray.length);
    const newVoltArray = [...voltArray];
    const newAmpArray = [...ampArray];
    while (newVoltArray.length < maxLen) {
      newVoltArray.push({ channel_name: '---', unit: '---', maxfv: '--', rms: '--' });
    }
    while (newAmpArray.length < maxLen) {
      newAmpArray.push({ channel_name: '---', unit: '---', maxfv: '--', rms: '--' });
    }

    // Set the new data
    setVoltageData(newVoltArray);
    setAmprData(newAmpArray);
  };

  const fetchData = async () => {
    

    try {

      const response = await getlatestsignal();
      
     
      setRSUList(response)
      //debugger;
    } catch (error) {
      console.error('Error retrieving RSU config:', error);
    }


//debugger;
    // console.log(combinedData);
   
   
    setLoading(false); // Set loading state to false
  };
  

  const mergedData = Object.values(rsu_list).flat().sort((a, b) => b.ts - a.ts);

  // console.log(allData);

  



  



  const fetchGraphData = async (rsuid, channel, trend1) => {
    const currentDate = new Date();

    // Get the start datetime for today
    const todayStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 0, 0, 0, 0);

    // Get the end datetime for today
    const todayEnd = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 1, 0, 0, 0, 0);

    // Calculate the epoch timestamp for selectedStartDate or todayStart
    const startDatetimeEpoch = selectedStartDate ? Math.floor(new Date(selectedStartDate).getTime()) : Math.floor(todayStart.getTime());

    // Calculate the epoch timestamp for selectedEndDate or todayEnd
    const endDatetimeEpoch = selectedEndDate ? Math.floor(new Date(selectedEndDate).getTime()) : Math.floor(todayEnd.getTime());

    try {
      let payload;
      
      if (trend1 === 1) {
        if (channel >= 105 && channel <= 107) {
          payload = JSON.stringify({
         
              rsu_id: rsuid,
              channel: channel,
              rmsValmin: 0.8,
              rmsValmax: 99,
              startTime: startDatetimeEpoch,
              endTime: endDatetimeEpoch
           
          });
        }
        if (channel >= 204 && channel <= 207) {
          payload = JSON.stringify({
          
              rsu_id: rsuid,
              channel: channel,

              rmsValmin: 18,
              rmsValmax: 99999,
              startTime: startDatetimeEpoch,
              endTime: endDatetimeEpoch
           
          });
        }

        if (channel >= 200 && channel <= 203) {
          payload = JSON.stringify({
         
              rsu_id: rsuid,
              channel: channel,
              rmsValmin: 80,
              rmsValmax: 99999,
              startTime: startDatetimeEpoch,
              endTime: endDatetimeEpoch
         
          });
        }
        if (channel >= 204 && channel <= 207) {
          payload = JSON.stringify({
         
              rsu_id: rsuid,
              channel: channel,
              rmsValmin: 18,
              rmsValmax: 99999,
              startTime: startDatetimeEpoch,
              endTime: endDatetimeEpoch
         
          });
        }
      } else if (trend1 === 0) {
        if (channel >= 105 && channel <= 107) {
          payload = JSON.stringify({
           
              rsu_id: rsuid,
              channel: channel,
              rmsValmin: 0,
              rmsValmax: 0.8,
              startTime: startDatetimeEpoch,
              endTime: endDatetimeEpoch
          
          });
        }

        if (channel >= 200 && channel <= 203) {
          payload = JSON.stringify({
        
              rsu_id: rsuid,
              channel: channel,
              rmsValmin: 0,
              rmsValmax: 80,
              startTime: startDatetimeEpoch,
              endTime: endDatetimeEpoch
          
          });
        }
        if (channel >= 204 && channel <= 207) {
          payload = JSON.stringify({
           
              rsu_id: rsuid,
              channel: channel,
              rmsValmin: 0,
              rmsValmax: 18,
              startTime: startDatetimeEpoch,
              endTime: endDatetimeEpoch
            
          });
       }
      } else {
        payload = JSON.stringify({
        
            rsu_id: rsuid,
            channel: channel,
            startTime: startDatetimeEpoch,
            endTime: endDatetimeEpoch
          
        });
      }

      let responseSData;
      debugger;
       if (trend1 === 0  || trend1 === 1) { 
        responseSData  = await getLineGraphTrendData(payload); 
       }else{
        responseSData  = await getLineGraphData(payload); 
       }


     // const responseSData = await getLineGraphData(payload); 
      debugger;
      setSelectednew(responseSData);
    } catch (error) {
      console.error('Error retrieving RSU config:', error);
    }
    //setLoadingGraph(false);
  };
  const handletrendChange = (event) => {
    setTrend('');
    const newTrendValue = event.target.value;

    setTrend(newTrendValue);

    //fetchGraphData(selectedItem, selectedChannel, newTrendValue);
  };

  const handleSubmit = () => {
    fetchGraphData(selectedItem, selectedChannel, trend);
  };

  const handleChannelChange = (event) => {
    setSignal(event.target.value);
    const channel = event.target.value;
    const rsuid = selectedItem;
    setSelectedChannel('');
    setSelectedChannel(channel);
   
  };

  

  useEffect(() => {
    // handleClick();

    // setVoltageData([]);
    // setAmprData([]);
    setLoading(true); // Set loading state to true
    fetchData();
    //setSelectedItem(0);
    //const intervalId = setInterval(() => {
    //fetchData();
    // }, 60000); // call every 60 seconds

    // return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStartDateChange = (date) => {
    setStartDate(date);
    //setError('');
  };

  const handleEndDateChange = (date) => {
    if (startDate && date < startDate) {
      //setError('End date cannot be before the start date');
    } else {
      setEndDate(date);
      // setError('');
    }
  };
  const handleOpenCalendar = () => {
    setCalendarOpen(true);
  };
  const handleEndOpenCalendar = () => {
    setEndCalendarOpen(true);
  };
  const handleClearStartDate = () => {
    setStartDate(null);
  };
  const handleClearEndDate = () => {
    setEndDate(null);
  };

  // const [selectedSlot, setSelectedSlot] = React.useState('1');

  // console.log(selectedSlot)

  // const handleClick = () => {
  //    setSelectedSlot("1");

  // };

  const renderRSUS = (
    <List dense sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      {/* <div style={{ borderRadius: '6px' }}>
            <TextField id="outlined-basic" label="Location" variant="outlined" />
         </div> */}
      {mergedData &&
        mergedData.map((value, index) => {
          debugger;
          const labelId = `checkbox-list-secondary-label-${value.loc_code}`;
          const isSelected = selected === index;
          const mergedItem = mergedData.find((item) => item.rsu_id === value.rsu_id);
          const isInRange = mergedItem && mergedItem.isInRange;
          const squareIconColor = isInRange ? 'success' : 'error';
          return (
            <ListItem
              key={index}
              button
              selected={isSelected}
              onClick={handleRSUClick(value.locCode, index)}
              style={{
                backgroundColor: isSelected ? '#6767A4' : 'initial',
                color: isSelected ? 'white' : 'initial'
              }}
              disablePadding
            >
              <ListItemButton>
                <TrafficTwoToneIcon />
                <ListItemText id={labelId} primary={`${value.locCode}`} />
              </ListItemButton>
              <ListItemSecondaryAction>
                <SquareIcon color={squareIconColor} sx={{ height: '10px' }} />
              </ListItemSecondaryAction>
            </ListItem>
          );
        })}
    </List>
  );

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ flexGrow: 1 }}>
        <div
          style={{
            backgroundColor: '#6767A4',
            color: '#FFFFFF',
            paddingTop: '5px',
            paddingBottom: '5px',
            borderTopLeftRadius: '10px',
            borderTopRightRadius: '10px'
          }}
        >
          <div style={{ display: 'flex', margin: '5px', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <Typography variant="h3">Signal</Typography>
            <div style={{ textAlign: 'center', flex: '1' }}>
              <Typography variant="h3">Real Time</Typography>
            </div>
          </div>
        </div>

        <Card sx={{ minWidth: '95%' }}>
          <Grid container spacing={1} style={{ marginTop: 5 }}>
            <Grid item xs={2}>
              <Card sx={{ minHeight: '78.5vh', overflow: 'auto' }}>{loading ? <CircularProgress sx={{ margin: 10 }} /> : renderRSUS}</Card>
            </Grid>
            <Grid item xs={10}>
              <Card>
                <Typography sx={{ fontSize: '20px', fontWeight: 'bold', marginLeft: '20px' }}>Current : {selectedItem}</Typography>
                <Grid item xs={12} sx={{ margin: '10px' }}>
                  <>
                    <Grid item xs={12} sx={{ margin: '10px' }}>
                      <Grid container spacing={0}>
                        <Grid item xs={6}>
                          <TableContainer component={Paper}>
                            <Table size="small" aria-label="a dense table">
                              <TableHead>
                                <TableRow>
                                  <TableCell>Parameter</TableCell>
                                  <TableCell>Range</TableCell>
                                  <TableCell align="right">Current Val</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {voltageData &&
                                  voltageData.map((row, index) => (
                                    <TableRow key={index} sx={{ '&:last-child td, &:last-child th': { border: 0 }, fontSize: 'small' }}>
                                      <TableCell align="left">{row.channel_name}</TableCell>
                                      <TableCell align="left">{row.maxfv}</TableCell>
                                      <TableCell align="right">
                                        {row.rms1}
                                        <>&nbsp;</>
                                        {row.channels[0].unit.toLowerCase()}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                          {/* )} */}
                        </Grid>
                        <Grid item xs={6}>
                          <TableContainer component={Paper}>
                            <Table size="small" aria-label="a dense table">
                              <TableHead>
                                <TableRow>
                                  <TableCell>Parameter</TableCell>
                                  <TableCell>Range</TableCell>
                                  <TableCell align="right">Current Val</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {amprData &&
                                  amprData.map((amprow, index) => {
                                    return (
                                      <TableRow key={index} sx={{ '&:last-child td, &:last-child th': { border: 0 }, fontSize: 'small' }}>
                                        <TableCell align="left">{amprow.channel_name}</TableCell>
                                        <TableCell align="left">{amprow.maxfv}</TableCell>
                                        <TableCell align="right">
                                          {!isNaN(amprow.rms1) ? (amprow.rms1 * 1000).toFixed(2) + ' mA' : '--'}

                                          {/* <> mA</> */}
                                        </TableCell>
                                      </TableRow>
                                    );
                                  })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Grid>
                        {/* <Grid item xs={4}>
                            <Item></Item>
                          </Grid> */}
                      </Grid>
                    </Grid>
                  </>
                </Grid>
              </Card>
              <Grid item xs={12}>
                <Item>
                  <div>
                    <Typography variant="h4" component="h4">
                      Signal Graph
                    </Typography>
                  </div>
                  <div>
                    <FormControl style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                      <div style={{ marginLeft: '30px', marginRight: '20px', width: '150px' }}>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          value={signal}
                          label="Signals"
                          style={{ width: '100%' }}
                          onChange={handleChannelChange}
                        >
                          <MenuItem value="-1">
                            <em>None</em>
                          </MenuItem>
                          {channelsData &&
                            channelsData.map((obj, index) => (
                              <MenuItem key={index} value={obj.channel} primaryText={obj}>
                                {obj.channel_name}
                              </MenuItem>
                            ))}
                        </Select>
                      </div>

                      <div style={{ marginRight: '20px', width: '150px' }}>
                        <Select
                          labelId="demo-simple-select-label"
                          id="trend"
                          value={trend}
                          label="Trend"
                          style={{ width: '100%' }}
                          onChange={handletrendChange}
                        >
                          <MenuItem value="-1">
                            <em>None</em>
                          </MenuItem>

                          <MenuItem value={1}>High Trend</MenuItem>
                          <MenuItem value={0}>Low Trend</MenuItem>
                        </Select>
                      </div>
                      <>
                        <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
                          {/* <Typography>Start Date:</Typography> */}

                          <DateTimePicker
                            value={startDate}
                            onChange={handleStartDateChange}
                            open={calendarOpen}
                            onOpen={() => setCalendarOpen(true)}
                            onClose={() => setCalendarOpen(false)}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                placeholder="Date & Time Picker"
                                InputProps={{
                                  endAdornment: (
                                    <>
                                      <IconButton size="small" onClick={handleOpenCalendar}>
                                        <CalendarTodayIcon />
                                      </IconButton>
                                      <IconButton size="small" onClick={handleClearStartDate}>
                                        <ClearIcon />
                                      </IconButton>
                                    </>
                                  )
                                }}
                                inputProps={{
                                  ...params.inputProps,
                                  placeholder: 'Start Date & Time'
                                }}
                              />
                            )}
                            clearable
                            clearText="Clear"
                            inputFormat="dd/MM/yyyy HH:mm:ss"
                            maxDateTime={new Date()}
                          />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
                          {/* <Typography>End Date:</Typography> */}
                          <DateTimePicker
                            value={endDate}
                             onChange={handleEndDateChange}
                            open={endcalendarOpen}
                            onOpen={() => setEndCalendarOpen(true)}
                            onClose={() => setEndCalendarOpen(false)}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                placeholder="End Date & Time Picker"
                                InputProps={{
                                  endAdornment: (
                                    <>
                                      <IconButton size="small" onClick={handleEndOpenCalendar}>
                                        <CalendarTodayIcon />
                                      </IconButton>
                                      {/* <IconButton size="small" onClick={handleClearEndDate}>
                              <ClearIcon />
                            </IconButton> */}
                                      {endDate && (
                                        <IconButton size="small" onClick={handleClearEndDate}>
                                          <ClearIcon />
                                        </IconButton>
                                      )}
                                    </>
                                  )
                                }}
                                inputProps={{
                                  ...params.inputProps,
                                  placeholder: 'End Date & Time'
                                }}
                              />
                            )}
                            clearable
                            clearText="Clear"
                            inputFormat="dd/MM/yyyy HH:mm:ss"
                            maxDateTime={new Date()} // Set maximum date to today
                            minDateTime={startDate} // Set minimum date to the selected start date
                          />
                        </Box>
                        {/* {loadinggrapgh ? (
                          <CircularProgress sx={{ margin: 10 }} />
                        ) : (
                          <>
                            {expofilter} */}
                        <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
                          <Button variant="contained" type="submit" onClick={handleSubmit}>
                            Submit
                          </Button>
                        </Box>
                        {/* </>
                        )} */}
                      </>
                    </FormControl>
                    {/* {loadinggrapgh ? (
                      <CircularProgress sx={{ margin: 10 }} />
                    ) : (
                      <>
                        {expofilter} */}
                    <CurrentTimeLineChart slot={expofilter} />
                    {/* </>
                    )} */}
                  </div>
                </Item>

                {/* )} */}
              </Grid>
            </Grid>
          </Grid>
        </Card>
      </Box>
    </LocalizationProvider>
  );
}
