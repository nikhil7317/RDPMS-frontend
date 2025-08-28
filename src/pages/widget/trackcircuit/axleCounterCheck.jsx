
import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { utils as XLSXUtils, writeFile as writeExcelFile } from 'xlsx';
import { getALLRSUData, getRsuconfig, getRsuid, getZoneinfo } from '_api/rsuAPI';

import { TableChart as ExcelIcon } from '@mui/icons-material';
import Paper from '@mui/material/Paper';

const MyComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [responseData, setResponseData] = useState([]);
  const [combinedData, setCombinedData] = useState([]);
  const [responseData1, setResponseData1] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { userName } = "rahul.sharma";
  const [error, setError] = useState('');
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const tableRef = useRef(null);
  const handleExportToExcel = () => {
    const table = tableRef.current;

    if (!table) {
      return;
    }

    const worksheet = XLSXUtils.table_to_sheet(table);
    const workbook = XLSXUtils.book_new();
    XLSXUtils.book_append_sheet(workbook, worksheet, 'Data');
    writeExcelFile(workbook, 'Axle_Counter.xlsx');
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const fetchData = async () => {
    try {
      // const currentDate = new Date();

      // // Set the time to 00:00:00
      // currentDate.setHours(0, 0, 0, 0);

      // // Get the start datetime in epoch format
      // const startDatetimeEpoch = Math.floor(currentDate.getTime());
      // //const startDatetimeEpoch = 1688520749000;
      // // Set the time to 23:59:59
      // currentDate.setHours(23, 59, 59, 999);

      // // Get the end datetime in epoch format
      // const endDatetimeEpoch = Math.floor(currentDate.getTime());

      const currentDate = new Date();

// Set the time to the current time
const currentHour = currentDate.getHours();
const currentMinutes = currentDate.getMinutes();
currentDate.setHours(currentHour, currentMinutes, 0, 0);

// Subtract 24 hours from the current time
currentDate.setDate(currentDate.getDate() - 1);

// Get the start datetime in epoch format
const startDatetimeEpoch = Math.floor(currentDate.getTime());

// Set the end datetime as the current time
const endDatetimeEpoch = Math.floor(new Date().getTime());
      const zones = getZoneinfo().split(',');
      const response = [];
      const response1 = [];
      const rsu_exits = [];
      for (const zone of zones) {
        const payloadRSU = JSON.stringify({
          rsu_by_uname: { rsu_uname: `${userName}_${zone}` }
        });

        const responseRSU = await getRsuid(payloadRSU);

        const rsuIds = responseRSU[0].rsu_id.split(',');
       
        for (const rsuId of rsuIds) {
          const trimmedRsuId = rsuId.trim();
          const payload = JSON.stringify({ rsu_id: trimmedRsuId });
          try {
            const rsuConfig = await getRsuconfig(payload);
            let rsuConfigarr= [];
            rsuConfigarr.push(rsuConfig);
         
          
            try {
              for (const data of rsuConfigarr) {
                const deviceKeys = Object.keys(data);
               
          
                for (const key of deviceKeys) {
                  const gears = data[key].gears;
                 
                  for (const gear of gears) {
                    const gearType = gear.type;
                    if (gearType === 1  || gearType === 2) {
                    //  console.log("Gear type is 3");
                    rsu_exits.push("RSU_"+key.split('-')[0]);
                      response.push(rsuConfig);
                      break;
                      // Perform your desired operations with the gear type
                    }
                    break;
                  }
                  break;
                }
                break;
              }
            } catch (error) {
              console.error("Error parsing JSON:", error);
            }
  
           
         
           // response.push(rsuConfig);
          } catch (error) {
            console.error('Error retrieving RSU config:', error);
          }
        }
        const commonElements = rsu_exits.filter(element => responseRSU[0].rsu_id.includes(element));
       
        const commonElementsString = commonElements.join(",");
        const payload1 = JSON.stringify({
          report_by_rsu: {
            ts_start: startDatetimeEpoch,
            ts_end: endDatetimeEpoch,
            limit: 1500,
            station_code: zone,
            rsu_ids: commonElementsString,
            sort_order: false
          }
        });
       
        const responseSData = await getALLRSUData(payload1);
        response1.push(responseSData);
      }
      const responseData = Object.values(response);
      const responseData1 = Object.values(response1);
      setResponseData(responseData);
      setResponseData1(responseData1);
      setError(null);
    } catch (error) {
      setError(error.message);
    }
  };

  const combineGears = (responseData, cfgId, channelId) => {
    const configurations = [];
    const matchingItem = responseData.find((data) => data.cfg_id === cfgId);
    if (matchingItem) {
      for (const gear of matchingItem.gears) {
        const matchingChannel = gear.channels.includes(channelId);
        if (matchingChannel) {
          configurations.push({
            gearName: gear.name,
            channel: channelId,
            gearType: gear.type,
            gearGroup_name: gear.group_name
          });
        }
      }
    }
    return configurations;
  };

  const combineChannels = (responseData, cfgId, channelId) => {
    const configurations = [];
    const matchingItem = responseData.find((data) => data.cfg_id === cfgId);
      if (matchingItem) {
      for (const channel of matchingItem.channels) {
        if (channel.id === channelId) {
          configurations.push(channel);
          return configurations;
        }
      }
    }
    return [];
  };
  const combineResponses = () => {
    if (Array.isArray(responseData)) {
    
        const combinedData = [];
      responseData1.forEach((item0) => {
        item0.forEach((item) => {
          let array = [];
          for (const item1 of responseData) {
            for (const key in item1) {
              if (key === item.cfg_id) {
                array.push(item1[key]);
                const matchingItem = array.find((data) => data.cfg_id === item.cfg_id && data.channel === item.id);
                const matchingChannels = combineChannels(array, item.cfg_id, item.channel);
                const combineGear = combineGears(array, item.cfg_id, item.channel);
                if (matchingItem) {
                  combinedData.push({ ...item, station: matchingItem.station, channels: matchingChannels, gears: combineGear });
                }

                break;
              }
            }
          
          }
        });
      });
      responseData1.splice(0, responseData1.length);
      setCombinedData(combinedData);
      console.log(JSON.stringify(combinedData))
    }
  };
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  
  const filteredGears = combinedData.filter((data) =>
    Object.values(data).some((value) => String(value).toLowerCase().includes(searchTerm.toLowerCase()))
  );

  

  const filteredData = filteredGears.map((item) => {

    const filteredItems = item.gears.filter((gear) => gear.gearType === 1 || gear.gearType === 2);
   
    return { ...item, gears: filteredItems };
  });

  useEffect(() => {
    fetchData();
    const intervalId = setInterval(() => {
      fetchData();
    }, 15000); // call every 15 seconds

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // other code
    // fetchData();
    combineResponses();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [responseData1, responseData]);



  //console.log(JSON.stringify(combinedData));
  return (
    <>
      {error && <div>{error}</div>}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <Tooltip title="Export to Excel">
            <IconButton onClick={handleExportToExcel}>
              <ExcelIcon />
            </IconButton>
          </Tooltip>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <TextField label="Search" variant="outlined" value={searchTerm} onChange={handleSearch} style={{ marginBottom: '10px' }} />
        </div>
      </div>
      <TableContainer component={Paper} sx={{ maxHeight: '600px', overflow: 'auto' }}>
        <Table  ref={tableRef} sx={{ minWidth: 650}} aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>rsu_id</TableCell>
              {/* <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Sensor Type</TableCell> */}
              {/*  <TableCell align="center">Gear Channel</TableCell>
              <TableCell align="center">Gear Type</TableCell> */}
              {/* <TableCell align="center">Gear Group Name</TableCell> */}
              {/* <TableCell align="center">Station Name</TableCell> */}
              {/* <TableCell align="center">Station Code</TableCell> */}
              {/* <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Name</TableCell> */}
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Location</TableCell>
              {/* <TableCell align="center">ts_map</TableCell> */}
              {/* <TableCell align="center">peak</TableCell> */}
              {/* <TableCell align="center">cfg_id</TableCell> */}
              {/* <TableCell align="center">rms</TableCell>
              <TableCell align="center">relay status</TableCell> */}
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Charger Status</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Feed Current</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Feed Voltage</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Relay Voltage</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Relay Current</TableCell>
              
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Choke</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Charger Input</TableCell>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Charger Output</TableCell>
              {/* <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Unit</TableCell> */}
              {/* <TableCell align="center">ttl</TableCell> */}
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>humidity</TableCell>
              {/* <TableCell align="center">aws_ts</TableCell> */}
              {/* <TableCell align="center">station_code</TableCell> */}
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>temperature</TableCell>

              {/*  <TableCell align="center">channel</TableCell>

              <TableCell align="center">Id</TableCell> */}
              {/* <TableCell align="center">Calibration</TableCell>
              <TableCell align="center">Divider_Ratio</TableCell> */}
              {/* <TableCell align="center">Maxfv</TableCell> */}
              {/* <TableCell align="center">Meas_type</TableCell> */}
              {/* <TableCell align="center">Minfv</TableCell> */}

              {/* <TableCell align="center">Zero_offset</TableCell> */}
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>Update On</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
          {filteredData &&
  filteredData
    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    .map((item, index) => {
                // const filteredGears = item.gears.filter((gear) => gear.gearType === 3);
                
                //  if (filteredGears.length === 0) {
                //   return null; // Skip rendering if there are no gears with gearType === 3
                // }
                
                // const filteredGears = filteredData.map((item) => {
                //   const filteredItems = item.gears.filter((gear) => gear.gearType === 3);
                //   if (filteredItems.length != 0) {
                //     return { ...item, gears: filteredItems };// Skip rendering if there are no gears with gearType === 3
                //   } 
                // });
                

                
                

                return (
                  <TableRow key={index}>
                    <TableCell align="center">{item.rsu_id}</TableCell>
                    {/* <TableCell align="center">{item.cfg_id} {item.ts}</TableCell> */}
                    {/* {filteredGears.map((gear, gearIndex) => (
                      <React.Fragment key={gearIndex}> */}
                        {/* <TableCell align="center">{gear.gearName || 'N/A'}</TableCell> */}
                        {/* <TableCell align="center">{gear.channel || 'N/A'}</TableCell> */}
                        {/* <TableCell align="center">{gear.gearType || 'N/A'}</TableCell> */}
                        {/* <TableCell align="center">{gear.gearGroup_name || 'N/A'}</TableCell> */}
                      {/* </React.Fragment>
                    ))} */}
                    {/* <TableCell align="center">{item.station && item.station.name}</TableCell> */}
                    {/* <TableCell align="center">{item.station && item.station.code}</TableCell> */}
                    {/* {item.channels.map((channel, channelIndex) => (
                      <React.Fragment key={channelIndex}>
                        <TableCell align="center">{channel.name}</TableCell>
                      </React.Fragment>
                    ))} */}
                    <TableCell align="center">{item.station && item.station.loc_code}</TableCell>

                    {/* <TableCell align="center">
                      {item.gears.map((gear) => {
                        if (gear.gearName.toLowerCase() === 'current' || gear.gearName.toLowerCase() === 'voltage') {
                          const channel = item.channels.find((channel) => channel.id === gear.channel);
                          if (channel && channel.unit === 'mA') {
                            return (item.peak * 1000).toFixed(2);
                          } else {
                            return (item.peak * 1).toFixed(2);
                          }
                        } else {
                          return '-';
                        }
                      })}
                    </TableCell> */}

{/* 
{item.channels.map((channel, channelIndex) => (
  [
    <TableCell key={channelIndex} align="center">{channel.name}</TableCell>,
  ]
))} */}


{item.channels.map((channel, channelIndex) => {
  if (
    channel.name.trim().toLowerCase() === "unit 1 - input voltage" &&
    channel.unit.trim().toLowerCase() === "v"
  ) {
    return (
      <TableCell key={channelIndex} align="center">
        {item.rms.toFixed(2)}{channel.unit}
      </TableCell>
    );
  } else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})} 

{item.channels.map((channel, channelIndex) => {
  if (
    channel.name.trim().toLowerCase() === "unit 1 - input current" &&
    channel.unit.trim().toLowerCase() === "ma" ||     channel.unit.trim().toLowerCase() === "a"
  ) {
    return (
      <TableCell key={channelIndex} align="center">
         {channel && channel.unit === 'mA' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
      </TableCell>
    );
  } else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})} 


{item.channels.map((channel, channelIndex) => {
  if (
    channel.name.trim().toLowerCase() === "unit 2 - input voltage" &&
    channel.unit.trim().toLowerCase() === "v"
  ) {
    return (
      <TableCell key={channelIndex} align="center">
        {item.rms.toFixed(2)}{channel.unit}
      </TableCell>
    );
  } else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})} 

{item.channels.map((channel, channelIndex) => {
  if (
    channel.name.trim().toLowerCase() === "unit 2 - input current" &&
    channel.unit.trim().toLowerCase() === "ma" ||     channel.unit.trim().toLowerCase() === "a"
  ) {
    return (
      <TableCell key={channelIndex} align="center">
         {channel && channel.unit === 'mA' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
      </TableCell>
    );
  } else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})} 



 {item.channels.map((channel, channelIndex) => {
  if (
    channel.name.trim().toLowerCase() === "vpr voltage" &&
    channel.unit.trim().toLowerCase() === "v"
  ) {
    return (
      <TableCell key={channelIndex} align="center">
        {item.rms.toFixed(2)}{channel.unit}
      </TableCell>
    );
  } else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})} 

{item.channels.map((channel, channelIndex) => {
  if (
    channel.name.trim().toLowerCase() === "vpr current" &&
    channel.unit.trim().toLowerCase() === "ma" ||     channel.unit.trim().toLowerCase() === "a"
  ) {
    return (
      <TableCell key={channelIndex} align="center">
         {channel && channel.unit === 'mA' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
      </TableCell>
    );
  } else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})} 

{/* {item.channels.map((channel, channelIndex) => {
  if (channel.name.trim().toLowerCase().includes('vpr voltage') && channel.unit.toLowerCase() === 'v') {
    return (
      <TableCell key={channelIndex} align="center">
        {item.rms.toFixed(2)}{channel.unit}
      </TableCell>
    );
  }else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})} */}


{/* {item.channels.map((channel, channelIndex) => {
  if (channel.name.trim().toLowerCase().includes('vpr current') && channel.unit.toLowerCase() === 'a' || channel.unit.toLowerCase() === 'ma' ) {
    return (
      <TableCell key={channelIndex} align="center">
      {channel && channel.unit === 'mA' ? (item.rms * 1000).toFixed(2) : item.rms.toFixed(2)}{channel.unit}
    </TableCell>
    );
  }else {
    return (
      <TableCell key={channelIndex} align="center">
        -
      </TableCell>
    );
  }
})}

 */}











                    
                    {/* <TableCell align="center">
                      {item.gears.map((gear) => {
                        if (gear.gearName.toLowerCase() === 'digital') {
                          if (item.logic === 1) {
                            return 'Idle Mode';
                          } else {
                            return 'Counting Mode';
                          }
                        } else {
                          return '-';
                        }
                      })}
                    </TableCell> */}

                    {/* {item.channels.map((channel, channelIndex) => (
                      <React.Fragment key={channelIndex}>
                        <TableCell align="center">{channel.unit}</TableCell>
                       
                      </React.Fragment>
                    ))} */}
                    {/* <TableCell align="center">{item.rms}</TableCell> */}
                    <TableCell align="center">{`${item.humidity.toFixed(2)}%`}</TableCell>
                    {/* <TableCell align="center">{item.station_code}</TableCell> */}
                    <TableCell align="center">{`${item.temperature.toFixed(2)}°C`}</TableCell>
                    {/* <TableCell align="center">{item.rsu_id}</TableCell> */}
                    {/*  <TableCell align="center">{item.channel}</TableCell> */}
                    {/* {item.channels.map((channel, channelIndex) => (
                      <React.Fragment key={channelIndex}> */}
                        {/* <TableCell align="center">{channel.id}</TableCell>
                        <TableCell align="center">{channel.calibration}</TableCell>
                        <TableCell align="center">{channel.divider_ratio}</TableCell> */}
                        {/* <TableCell align="center">{channel.maxfv}</TableCell> */}
                        {/* <TableCell align="center">{channel.meas_type}</TableCell> */}
                        {/* <TableCell align="center">{channel.minfv}</TableCell> */}
                        {/* <TableCell align="center">{channel.name}</TableCell> */}
                        {/* <TableCell align="center">{channel.unit}</TableCell> */}
                        {/* <TableCell align="center">{channel.zero_offset}</TableCell> */}
                      {/* </React.Fragment>
                    ))} */}
                    <TableCell align="center">{new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}</TableCell>
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[10, 25, 50,100,filteredData.length]} // Include -1 for "All" option
          component="div"
          count={filteredData.length} // Total number of rows
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          style={{ position: 'sticky', bottom: 0, background: 'white' }}
        />
      </TableContainer>
    </>
  );
};

export default MyComponent;
