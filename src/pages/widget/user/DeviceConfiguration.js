import 'jspdf-autotable';

import * as XLSX from 'xlsx';

import {
  Autocomplete,
  Backdrop,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Divider,
  Fade,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react'

import CloseIcon from '@mui/icons-material/Close';
import { TableChart as ExcelIcon } from '@mui/icons-material';
import Paper from '@mui/material/Paper';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import Snackbar from '@mui/material/Snackbar';
import axios from 'utils/axios';
import jsPDF from 'jspdf';
import { styled } from '@mui/material/styles';
import  { tableCellClasses } from '@mui/material/TableCell';

// import Select from 'react-select';



function DeviceConfiguration() {
  
  const [sortConfig, setSortConfig] = useState({ key: 'rsuid', direction: 'asc' });
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [openmodal, setOpenModal] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterresult, setfilterresult] = useState([]);
  const [selectedRsuid, setSelectedRsuid] = useState('');
  const [longitude, setLocation] = useState('');
  const [latitude, setLatitude] = useState('');
 
  const [section, setSection] = useState('');


  const [modalValue, setModalValue] = useState(null);
  const [page, setPage] = useState(0);
  





  const handleSearch = (e) => {
    const search = e.target.value;
    setSearchTerm(search);
    if (search != null) {
      const filterdata = data.filter((item) => {
        return Object.values(item).join('').toLowerCase().includes(search.toLowerCase())
      })
      setfilterresult(filterdata)
    } else {
      setfilterresult(data);
    }
  }



  const modalStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background overlay
  };
  const closeButtonStyle = {
    marginLeft: 'auto',
    backgroundColor: 'primary',
    
  };
  const cardStyle = {
    minWidth: 300,
    maxWidth: 1200,
  };
  const handleOpenModal = (value,name) => {
    handleRsuidChange(value);
    setModalValue(name); // Set the value passed to the modal
    setOpenModal(true);
  };
  const handleCloseModal = (event) => {
    event.stopPropagation(); // Stop propagation to prevent closing modal when clicking inside it
    setOpenModal(false);
  };

 


  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
      position: 'sticky',
    top: 0, // Adjust this value according to your needs
    zIndex: 1, // Ensures the header stays above the table body
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 18,
    },
  }));
  const fetchData = async () => {
    try {
      const response = await axios.post('/rsuinfo/all')
     // debugger;


     const sorted = response.data.sort((a, b) => {
      if (a.rsuid < b.rsuid) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a.rsuid > b.rsuid) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });



     
      setData(modifyResponseData(sorted));
      setOpenModal(false);
    }
    catch (err) {
      console.log(err)
    }
  }
  const modifyResponseData = (data) => {
    return data.map(item => {
      // Map gear type values to custom strings
      let modifiedItem = { ...item };
      switch (item.geartype) {
        case 0:
          modifiedItem.geartype = 'Point Machine';
          break;
        case 1:
          modifiedItem.geartype = 'Track Circuit - Track Relay';
          break;
        case 2:
          modifiedItem.geartype = 'Track Circuit - Track Feed';
          break;
        case 3:
          modifiedItem.geartype = 'Signal';
          break;
        case 4:
          modifiedItem.geartype = 'Axle Counter';
          break;
        case 5:
          modifiedItem.geartype = 'Custom Gear Type';
          break;
        // Add more cases if needed
        default:
          modifiedItem.geartype = 'Unknown';
      }
      return modifiedItem;
    });
  };
  
  const handleRsuidChange = (rsuid) => {
    debugger;
    const newValue = data.find(item => item.rsuid === rsuid);
    if (newValue) {
      // newValue is the whole object selected
      setSelectedRsuid(rsuid);

      // Directly use properties from the newValue object
      setSection(newValue.section || '');
      setLocation(newValue.longitude || '');
      setLatitude(newValue.latitude || '');
    } else {
      // Handle deselection
      setSelectedRsuid('');
      setLocation('');
      setLatitude('');
      setSection('');

    }
  };
  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0,
    },
  }));
  const handleUpdate = async (e) => {
    e.preventDefault();
    
    // Assuming you have an update API endpoint and you need to send selectedRsuid to update
    try {
     
      const response = await axios.post('/rsuinfo/update', { rsuid: selectedRsuid,section, latitude, longitude });
      // Handle the response from the backend as needed
      //console.log(response.data);
      // alert("Updated Successfully!...")
      setOpen(true);
     
      //setSelectedRsuid('');
      //setLocation('');
      //setLatitude('');
      fetchData();

    } catch (err) {
      console.log(err);
      // alert('err')
    }
  };
  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  useEffect(() => {
    // Fetch data initially
    fetchData();

    // Set up interval to fetch data every 2 minutes
    const intervalId = setInterval(() => {
      fetchData();
    }, 2 * 60 * 1000); // 2 minutes in milliseconds

    // Clean up interval on component unmount or when dependency array changes
    return () => clearInterval(intervalId);
  }, []); // Empty dependency array to run the effect only once when component mounts

  

  const handleExportToExcel = () => {
    const tableData = data.map((rsu,index) => [
      index + 1,
      rsu.rsuid,
      rsu.name,
      rsu.geartype === 5 ? 'Point Machine' :
      rsu.geartype === 2 ? 'Track Circuit - Track Feed' :
      rsu.geartype === 1 ? 'Track Circuit - Track Relay' :
      rsu.geartype === 0 ? 'Point Machine' :
      rsu.geartype === 3 ? 'Signal' :
      rsu.geartype === 4 ? 'Axle Counter' :
      rsu.geartype,
      rsu.latitude,
      rsu.longitude
    ]);

    // Create XLSX worksheet
    const worksheet = XLSX.utils.aoa_to_sheet([
      ['S.No', 'RSU_ID', 'Gear Name', 'Gear Type', 'Latitude', 'Longitude'],
      ...tableData
    ]);

       // Make header bold
       const headerStyle = {
        font: { bold: true, size: 24 }
      };
      for (let i = 0; i < 6; i++) {
        worksheet[XLSX.utils.encode_cell({ r: 0, c: i })] = { ...worksheet[XLSX.utils.encode_cell({ r: 0, c: i })], ...headerStyle };
      }
  
      // Autofit column widths
      const range = XLSX.utils.decode_range(worksheet['!ref']);
      for (let C = range.s.c; C <= range.e.c; ++C) {
        let maxStringLength = 0;
        for (let R = range.s.r; R <= range.e.r; ++R) {
          const cell = worksheet[XLSX.utils.encode_cell({ r: R, c: C })];
          if (cell && cell.t === 's') {
            if (cell.v.length > maxStringLength) {
              maxStringLength = cell.v.length;
            }
          }
        }
        const additionalWidth = 2; // Additional width for better appearance
        const maxWidth = 20; // Max width to avoid very wide columns
        const finalWidth = Math.min(maxWidth, Math.ceil((maxStringLength + additionalWidth) * 1.2));
        worksheet['!cols'] = worksheet['!cols'] || [];
        worksheet['!cols'][C] = { width: finalWidth };
      }
  

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');

    // Write Excel file
    XLSX.writeFile(workbook, 'device_location.xlsx');
   
  };
  const downloadPdf = () => {
    const unit = 'pt';
    const size = 'A4';
    const orientation = 'portrait';
  
    const marginLeft = 40;
    const doc = new jsPDF(orientation, unit, size);
  
    doc.setFontSize(10);
  
    const title = 'Device Location Report';
    const headers = [['S.No', 'RSU_ID', 'Gear Name', 'Gear Type', 'Latitude', 'Longitude']];
  
    const tableData = data.map((rsu, index) => [
      index + 1,
      rsu.rsuid,
      rsu.name,
      rsu.geartype === 5 ? 'Point Machine' :
      rsu.geartype === 2 ? 'Track Circuit - Track Feed' :
      rsu.geartype === 1 ? 'Track Circuit - Track Relay' :
      rsu.geartype === 0 ? 'Point Machine' :
      rsu.geartype === 3 ? 'Signal' :
      rsu.geartype === 4 ? 'Axle Counter' :
      rsu.geartype,
      rsu.latitude,
      rsu.longitude
    ]);
  
    const content = {
      startY: 50,
      head: headers,
      body: tableData,
      theme: 'grid', // Optional 'striped', 'grid', 'plain', 'css' (see documentation for details)
      styles: {
        fontSize: 10,
        cellPadding: 5,
        overflow: 'linebreak', // Overflow for linebreak when content exceeds cell width
        columnWidth: 'auto' // Auto fit column width
      }
    };
  
    doc.text(title, marginLeft, 40);
    doc.autoTable(content);
    doc.save('device_location.pdf');
  };
  // Function to define the action button in the Snackbar (optional)
  const action = (
    <React.Fragment>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <>
    <Grid container direction="column" minHeight="100vh">
      
      <Grid item lg={12} md={12} sm={12} xs={12} flexGrow={1}>
      <Card sx={{ px: 3, py: 2, mb: 3 }} style={{ marginTop: '10px', marginBottom: '35px' }}>
      <Box  style={{marginBottom: '10px',marginTop: '10px'}}>
          <Stack direction={"row"} >
          <div style={{ display: 'flex', alignItems: 'center' }}>
  <Stack sx={{ marginLeft: '25px' }}>
    <Tooltip title="Export to Excel">
      <IconButton onClick={handleExportToExcel}>
        <ExcelIcon />
      </IconButton>
    </Tooltip>
  </Stack>
  <Stack sx={{ marginLeft: '25px' }}>
    <Tooltip title="Download PDF">
      <IconButton onClick={downloadPdf}>
        <PictureAsPdfIcon />
      </IconButton>
    </Tooltip>
  </Stack>
</div>

            <Stack direction={"row"} alignItems={"center"} justifyContent={"flex-end"} spacing={2} flex={1}>
              <Box>
                <TextField label="Search" variant="outlined" value={searchTerm} style={{ marginBottom: '10px',marginRight: '10px' }}  onChange={(e) => handleSearch(e)} />
              </Box>
             
            </Stack>
          </Stack>
        </Box>
      
     
          
          {/* <Box sx={{ display: 'flex', alignItems: 'center' }}>
          </Box> */}
          <TableContainer component={Paper}  sx={{ maxHeight: '600px',border: '1px solid #ddd' }}>
    <Table stickyHeader  id="table-to-download"  aria-label="sticky table">
                                                        <TableHead>
                                                            <TableRow>
                                                            <StyledTableCell align="center" >S.No</StyledTableCell>
                                                                <StyledTableCell align="center" >rsu id</StyledTableCell>
                                                                <StyledTableCell align="center" >Gear Name</StyledTableCell>
                                                                <StyledTableCell align="center" >Section</StyledTableCell>
                                                                <StyledTableCell align="center" >Gear Type</StyledTableCell>
                                                             
                                                                <StyledTableCell align="center" >Latitude</StyledTableCell>
                                                                <StyledTableCell align="center" >longitude</StyledTableCell>
                                                               <StyledTableCell align="center" >Action</StyledTableCell> 
                                                            </TableRow>
                                                        </TableHead>
                                                         <TableBody>
                                                         {  searchTerm.length > 1 ? (
                  filterresult.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((rsu, index) => (
                                                                <StyledTableRow key={index} style={{ border: '1px solid #ddd' }}>
                                                                   <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                                                                    <TableCell align="center" >{rsu.rsuid}</TableCell>

                                                                    <TableCell align="center" >{rsu.name}</TableCell> 
                                                                    <TableCell align="center" >{rsu.section != null ? rsu.section : 'N/A'}</TableCell> 
                                                                    <TableCell align="center">{rsu.geartype === 5 ?'Point Machine':rsu.geartype === 2 ?'Track Circuit - Track Feed':rsu.geartype === 1 ?'Track Circuit - Track Relay':rsu.geartype === 0 ?'Point Machine':rsu.geartype === 3 ? 'Signal' : rsu.geartype === 4 ? 'Axle Counter' : rsu.geartype}</TableCell>

                                                                    <TableCell align="center">{rsu.latitude}</TableCell>
                                                                    <TableCell align="center">{rsu.longitude}</TableCell>
                                                                   
                                                                    <TableCell align="center">
                          <Stack direction="row" spacing={1} alignItems={"center"} justifyContent={"center"}>
                            <Tooltip title="Edit Position">

                              <Button variant='contained' onClick={() => handleOpenModal(rsu.rsuid,rsu.name)} >Edit</Button>   
                              {/* onClick={() => EditUser(rsu.rsuid)} */}
                            </Tooltip>
                      
                          </Stack>
                        </TableCell>
                                                                    
                                                                </StyledTableRow>
                                                            ))
                                                         ): (
                                                          data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((rsu, index) => (
                                                            <StyledTableRow key={index} style={{ border: '1px solid #ddd' }}>
                                                           <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                                                           <TableCell align="center" >{rsu.rsuid}</TableCell>

                                                           <TableCell align="center" >{rsu.name}</TableCell> 
                                                           <TableCell align="center" >{rsu.section != null ? rsu.section : 'N/A'}</TableCell> 
                                                           <TableCell align="center">{rsu.geartype === 5 ?'Point Machine':rsu.geartype === 2 ?'Track Circuit - Track Feed':rsu.geartype === 1 ?'Track Circuit - Track Relay':rsu.geartype === 0 ?'Point Machine':rsu.geartype === 3 ? 'Signal' : rsu.geartype === 4 ? 'Axle Counter' : rsu.geartype}</TableCell>

                                                           <TableCell align="center">{rsu.latitude}</TableCell>
                                                           <TableCell align="center">{rsu.longitude}</TableCell>
                                                          
                                                           <TableCell align="center">
                 <Stack direction="row" spacing={1} alignItems={"center"} justifyContent={"center"}>
                   <Tooltip title="Edit Position">

                     <Button variant='contained' onClick={() => handleOpenModal(rsu.rsuid,rsu.name)} >Edit</Button>   
                     {/* onClick={() => EditUser(rsu.rsuid)} */}
                   </Tooltip>
             
                 </Stack>
               </TableCell>
                                                           
                                                       </StyledTableRow>
             
                                                        
                                                            ))
                                                         )
                                                                }
        
                                                        </TableBody> 
                                                    </Table>
                                                </TableContainer>
                                                <Divider />
                                                <TablePagination
  rowsPerPageOptions={[10, 25, 50, 100, { label: 'All', value: -1 }]}
  component="div"
  count={searchTerm.length > 1 ? filterresult.length : data.length} // Dynamically set count based on filtering
  rowsPerPage={rowsPerPage}
  page={page}
  onPageChange={handleChangePage}
  onRowsPerPageChange={handleChangeRowsPerPage}
  sx={{
    position: 'sticky',
    bottom: 0,
    background: 'white',
    borderTop: '1px solid #ddd',
    '& .MuiToolbar-root': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%', // Ensure full width
      padding: '8px 16px', // Add padding for spacing
    },
    '& .MuiToolbar-root .MuiTablePagination-actions': {
      // Adjust styles for pagination actions
      flex: 'none', // Prevent actions from growing
    },
  }}
/>

     

<Snackbar
              open={open}
              autoHideDuration={3000}
              onClose={handleClose}
              message="Device Configuration Updated Successfully!..."
              action={action}
              color="success"
              
            />
                          
        </Card>
      </Grid>
      
    </Grid>
    
    <Modal
        open={openmodal}
        onClose={handleCloseModal}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >

<div style={{ ...modalStyle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Card style={cardStyle}>
          <CardHeader title={`Update Location for ${modalValue}`} />

            <CardContent>
            <Box width="100%" overflow="auto" component="form" >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '20px',
                }}
              >
             
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                
                
                    <Typography>Gear Name:</Typography>&nbsp;
                    <Autocomplete
                      disablePortal
                      id="combo-box-demo"
                      options={data} // Your array of objects
                      getOptionLabel={(option) => option.name} // Label uses the 'name' property
                      value={data.find(option => option.rsuid === selectedRsuid) || null}
                      onChange={handleRsuidChange}
                      renderInput={(params) => <TextField {...params} label="Select Gear Name" />}
                      sx={{ width: 300 }}
                    />

                        <Typography>Section</Typography>&nbsp;
                         <TextField value={section} name='section' label="Enter Section" onChange={(e) => setSection(e.target.value)} />
  
                   
                        <Typography>Latitude:</Typography>&nbsp;
                         <TextField value={latitude} name='latitude' label="Enter Latitude" onChange={(e) => setLatitude(e.target.value)} />
  

                   
                      <Typography>Longitude </Typography>&nbsp;
                      <TextField value={longitude} name="longitude" label="Enter Longitude" onChange={(e) => setLocation(e.target.value)}  />
                   
                  
                    
                  
                    
                    </Box>
           
              </Box>
            </Box>
        
            </CardContent>
            <CardActions>
              <Button onClick={handleCloseModal} style={closeButtonStyle}  variant="outlined">
                Close 
              </Button>
              <Button variant="contained" onClick={handleUpdate}>Update</Button>

            </CardActions>
          </Card>
        </div>
     

    
      </Modal>
               
               </>
  )
}

export default DeviceConfiguration
