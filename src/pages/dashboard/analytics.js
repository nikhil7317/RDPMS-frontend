import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import 'leaflet-defaulticon-compatibility';

import {
  Box,
  Card,
  Checkbox,
  CircularProgress,
  FormControl,
  FormControlLabel,
  FormGroup,
  Grid,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import { CheckBox, CleaningServices } from '@mui/icons-material';
import { MapContainer, Marker, TileLayer, Tooltip } from 'react-leaflet';
import React, { Fragment, useContext, useEffect, useState } from 'react';
import { getUserMapData, getUserSectionData } from '../../_api/rsuAPI';

import AnalysisDevice from './analysisdevice';
import CriticalTable from './CriticalTable';
import { GlobalStoreContext } from 'GlobalStoreProvider';
import L from 'leaflet';
import { min } from 'lodash';

export default function HomePage() {
  const { palette } = useTheme();
  const { getValue } = useContext(GlobalStoreContext); 
  
  const [markers, setmarkers] = useState([]);
  const [showNormal, setShowNormal] = useState(true);
  const [showDeviceOffline, setShowDeviceOffline] = useState(true);
  const [showAlert, setShowAlert] = useState(true);
  const [showLeafletMap, setShowLeafletMap] = useState(true);
  const [selectlocation, setSelectLocation] = useState('ROK');
  const [selectMap, setSelectMap] = useState('leaflet');
  const [selectedOption, setSelectedOption] = useState('');
  const [data, setResponse] = useState([]);
  const [mapCenter, setMapCenter] = useState([0, 0]);   // Default center
  
  const [mapDataFetched, setMapDataFetched] = useState(false);

  const fetchMap = async () => {
    try {
  
      const response =   await getUserMapData();  
      const rsuData = response.data;
      // Transform the object into an array of RSU objects
      const markers = Object.keys(rsuData).map(key => {
        return {
          id: key, // Keep the RSU identifier
          ...rsuData[key] // Spread the rest of the RSU data
        };
      });
      setmarkers(markers); // Now markers is an array of RSU objects
      //console.log('markers', markers)
    } catch (err) {
      console.error(err);
    }
  }
  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;

    if (name === 'normal') {
      setShowNormal(checked);
    } else if (name === 'deviceOffline') {
      setShowDeviceOffline(checked);
    }
    else if (name === 'alert') {
      setShowAlert(checked);
    }
  };
  const filteredMarkers = markers.filter((item) => {

    if (item.data !== null) {
      // Your existing filtering logic
      if (showNormal && showDeviceOffline) {
        return true; // Show all markers
      } else if (showNormal) {
        return item.status.toString() === 'true';
      } else if (showDeviceOffline) {
        return item.status.toString() === 'false';
      }
    }
    return false; // Default case, should not happen
  });

  useEffect(() => {
console.log("test",getValue("selectedSection"))
const sectionList = getValue("sectionList"); // Get the list of sections
const selectedSection = getValue("selectedSection"); 
//console.log("Selected Section:", selectedSection);
//console.log("Section List:", sectionList);

if (selectedSection !== undefined && sectionList && sectionList[selectedSection] !== undefined) {
  const selectedSectionValue = sectionList[selectedSection];
 // console.log("Selected Section Value:", selectedSectionValue);
}

}, [getValue]); 

useEffect(() => {
  // Function to fetch both maps and data concurrently
  const fetchDataAsync = async () => {
    try {
      // Fetch both functions in parallel
      await Promise.all([fetchMap()]);
    } catch (error) {
      console.error('Error fetching data:', error.message);
    }
  };

  // Initial fetch
  fetchDataAsync();

  // Set an interval to fetch the data every 60 seconds (60000 ms)
  const intervalId = setInterval(fetchDataAsync, 60000);

  // Cleanup the interval on component unmount or dependency change
  return () => clearInterval(intervalId);

  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [setmarkers]); 


useEffect(() => {
  if (filteredMarkers.length > 0) {
    const latitudes = filteredMarkers.map(item => parseFloat(item.position[0]));
    const longitudes = filteredMarkers.map(item => parseFloat(item.position[1]));

    // Calculate the average latitude and longitude
    const avgLatitude = latitudes.reduce((sum, lat) => sum + lat, 0) / latitudes.length;
    const avgLongitude = longitudes.reduce((sum, lon) => sum + lon, 0) / longitudes.length;

    setMapCenter([avgLatitude, avgLongitude]);
    setMapDataFetched(true); 
    //console.log(mapCenter);
  }
}, [filteredMarkers]);

  // Function to return the appropriate icon based on the "device" value
  const getMarkerIcon = (device) => {
    const trueIcon = new L.Icon({
      iconUrl: process.env.PUBLIC_URL + '/loc_box.png', //true icon image
      iconSize: [40, 40], // Adjust the size of the icon
      iconAnchor: [20, 40] // Adjust the position of the icon anchor
    });

    const falseIcon = new L.Icon({
      iconUrl: process.env.PUBLIC_URL + '/yellow.png', //false icon image
      iconSize: [40, 40], // Adjust the size of the icon
      iconAnchor: [20, 40] // Adjust the position of the icon anchor
    });

    return device === 'true' ? trueIcon : falseIcon;
  };

  const handleMapSelection = (eventKey) => {
    if (eventKey.target.value === 'leaflet') {
      setShowLeafletMap(true);
      setSelectMap(eventKey.target.value);
    } else if (eventKey.target.value === 'custom') {
      setShowLeafletMap(false);
      setSelectMap(eventKey.target.value);
    }
  };
  const mapComponent = showLeafletMap ? (
    <Grid item lg={12} md={12} sm={12} xs={12} sx={{ minHeight: '500px' }}>
      <Card sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%', marginTop: '10px', border: '1px solid black' }}>
        {mapDataFetched ? (
          <MapContainer
            style={{ minHeight: '495px' }}
            center={mapCenter}
            zoom={15}
            key={filteredMarkers.length}  // Trigger re-render when markers or map center changes
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {filteredMarkers.map((item) => {
              const position = item.position ? [parseFloat(item.position[0]), parseFloat(item.position[1])] : null;

              return (
                position && (
                  <Marker position={position} icon={getMarkerIcon(item.status.toString())} key={item.id}>
                    <Tooltip>
                      <div>Gear Type: {item.geartype}</div>
                      <div>Gear Name: {item.name}</div>
                      <div>Updated On {item.ts ? new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '-'}</div>
                    </Tooltip>
                  </Marker>
                )
              );
            })}
          </MapContainer>
        ) : (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '500px',
            padding: '20px'
          }}>
            <CircularProgress />
          </div>
        )}
      </Card>
    </Grid>
  ) : (
    <Grid item lg={12} md={12} sm={12} xs={12}>
      <Card sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%', marginTop: '10px', border: '1px solid black' }}>
        <img src="/iot_img_new.png" alt="location_boxes" style={{ width: '100%', height: '340px' }} />
      </Card>
    </Grid>
  );

  const handleChange = (event) => {
    setSelectLocation(event.target.value);
  };

  return (
    <Box  style={{  minHeight: '80vh', marginTop: '-25px', }}>
    <Box  sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%', marginTop: '5px', border: '1px solid gray', borderRadius: '8px',  }}>
    
      <Grid item lg={12} md={12} sm={12} xs={12} >
        <Card sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%', marginTop: '10px', border: '1px solid gray', borderRadius: '8px' }}>
          {/* <Typography variant="h5" component="h2" style={{ fontSize: '25px', fontWeight: 'bold', textAlign: 'left' }}>
            Device Analysis
          </Typography> */}
          <AnalysisDevice color={[palette.primary.dark, palette.primary.main, palette.primary.light]} livedata={markers} />
        </Card>
      </Grid>

      <Grid item lg={12} md={12} sm={12} xs={12}  >
        <Card sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%', marginTop: '10px', border: '1px solid black', backgroundColor: "#F6F0F0" }}>
          <Box style={{ display: 'flex', alignItems: 'center', padding: '10px' }}>
          <FormControl 
  variant="outlined" 
  sx={{ minWidth: 120, marginRight: '10px' }}
>
  <InputLabel 
    id="demo-simple-select-label"
    sx={{ color: '#000' }} // Darker Label
  >
    Select Location
  </InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={selectlocation}
    onChange={handleChange}
    label="Select Location"
  >
    <MenuItem value={'ROK'}>ROK</MenuItem>
  </Select>
</FormControl>



            <Box>
              <FormControl  variant="outlined"  sx={{ minWidth: 120, marginRight: '10px' }}>
                <InputLabel id="demo-simple-select-label" sx={{ color: '#000',  }} >Select View</InputLabel>
                <Select
                  labelId="demo-simple-select-label1"
                  id="demo-simple-select1"
                  value={selectMap}
                  onChange={handleMapSelection}
                  label="Select View"
                >
                  <MenuItem value="leaflet">Map View</MenuItem>
                  <MenuItem value="custom">Location View</MenuItem>
                </Select>
              </FormControl>

            </Box>
            {showLeafletMap && (
              <Box sx={{ display: 'flex', alignItems: 'center', padding: '10px' }}>
                {/* {mapComponent} */}
                <Box sx={{ marginLeft: '10px', display: 'flex', alignItems: 'center' }}>


                  <FormGroup sx={{ display: 'flex', flexDirection: 'row' }} >
                    
                    <FormControlLabel
                      control={<Checkbox checked={showNormal} onChange={handleCheckboxChange} name="normal" />}
                      label="Normal"
                    />
                    <FormControlLabel
                      control={<Checkbox checked={showDeviceOffline} onChange={handleCheckboxChange} name="deviceOffline" />}
                      label="Device Offline"
                    />
                    <FormControlLabel control={< Checkbox checked={showAlert} onChange={handleCheckboxChange} name="alert" />}
                     label="Alert" />
                  </FormGroup>

                </Box>
              </Box>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginLeft: 'auto' }}>
              <Card sx={{ px: 1, py: 1, mb: 1, width: '100%', height: '100%', backgroundColor: '#FFE0B5' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginRight: '20px' }}>
                    <img src="/loc_box.png" alt="location_boxes" style={{ width: '30px', height: '30px', marginRight: '5px' }} />
                    <span>Normal</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', marginRight: '20px' }}>
                    <img src="/yellow.png" alt="location_boxes" style={{ width: '30px', height: '30px', marginRight: '5px' }} />
                    <span>Device Offline</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img src="/red.png" alt="location_boxes" style={{ width: '30px', height: '30px', marginRight: '5px' }} />
                    <span>Gear Alert</span>
                  </div>
                </div>
              </Card>
            </div>
          </Box>
          {mapComponent}
        </Card>
      </Grid>  
    </Box>
    </Box>
  );
}
