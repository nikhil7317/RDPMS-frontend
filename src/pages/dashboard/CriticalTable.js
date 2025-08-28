import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextareaAutosize
} from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import { getACKALERT, getALLALERT, getClearALERT, getRsuid, getZoneinfo } from '_api/rsuAPI';

import CircularProgress from '@mui/material/CircularProgress';
import CloseIcon from '@mui/icons-material/Close';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import  { tableCellClasses } from '@mui/material/TableCell';

//import AWSCognitoContext from 'contexts/AWSCognitoContext';


const CriticalTable = () => {
 const [combinedData, setCombinedData] = useState([]);
 const [page, setPage] = useState(0);
 const [rowsPerPage, setRowsPerPage] = useState(10);
// const { userName } = useContext(AWSCognitoContext);
 const [isLoading, setIsLoading] = useState(false);
 const [isModalOpen, setIsModalOpen] = useState(false);
 const [modalValuesACK, setModalValuesACK] = useState();
 const [modalValuesClear, setModalValuesClear] = useState();

 const [isModalOpenclear, setIsModalOpenclear] = useState(false);
 

 const handleOpenModalClear = (id) => {
   setModalValuesClear(id);
      
   setIsModalOpenclear(true);
 };

 const handleCloseModalClear = () => {
   setIsModalOpenclear(false);
  // setRemarks('');
 };

 // const handleRemarksChange = (event) => {
 //   event.preventDefault(); // Prevent the default behavior
 //   setRemarks(event.target.value);
 // };

 const handleOpenModal = (id) => {
   setModalValuesACK({ id });
   setIsModalOpen(true);
 };

 const handleCloseModal = () => {
   setIsModalOpen(false);
 };



 const ACKModal = ({ open, onClose }) => {
   return (
     <Dialog open={open} onClose={onClose}>
       <DialogTitle>Confirm
       <IconButton
         aria-label="close"
         onClick={onClose}
         sx={{
           position: 'absolute',
           right: 8,
           top: 8,
           color: (theme) => theme.palette.grey[500],
         }}
       >
         <CloseIcon />
       </IconButton>
       </DialogTitle>
       <DialogContent>
         {/* Your modal content goes here */}
        Are You Sure You Want To Acknowledge.
       </DialogContent>
       <DialogActions>
       <Button onClick={() => updateAck(modalValuesACK)} color="success">
           Yes
         </Button>
         <Button onClick={onClose} color="primary">
           No
         </Button>
       </DialogActions>
     </Dialog>
   );
 };
 



 const ClearModal = ({ open, onClose }) => {
   const [remarks, setRemarks] = useState('');
  
   const handleRemarksChange = (event) => {
     setRemarks(event.target.value);
   };
   
   return (
     
     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
       <DialogTitle>Are You Sure You Want To Clear!
       <IconButton
         aria-label="close"
         onClick={onClose}
         sx={{
           position: 'absolute',
           right: 8,
           top: 8,
           color: (theme) => theme.palette.grey[500],
         }}
       >
         <CloseIcon />
       </IconButton>
       </DialogTitle>
       <DialogContent>
         {/* Your modal content goes here */}
        {/* <h5>Are You Sure You Want To Clear.</h5> */}
        <TextareaAutosize
         minRows={3}
         maxRows={6} // Set an appropriate value here
         placeholder="Enter remarks..."
         value={remarks}
         onChange={handleRemarksChange}
         style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
       />
       </DialogContent>
       <DialogActions>
       <Button onClick={() => updateClear(modalValuesClear,remarks)} color="success">
           Yes
         </Button>
         <Button onClick={onClose} color="primary">
           No
         </Button>
       </DialogActions>
     </Dialog>
   );
 };

 const updateAck = async (id) => {
   setIsLoading(true); 



   try {
     const response = await getACKALERT(id);
   //debugger;
    
     const isSuccess = response.status;


     if (isSuccess >= 200 && isSuccess < 300) {
       // Request was successful
       setIsModalOpen(false);
       setIsLoading(false); 
      fetchData();
       console.log('Request was successful');
     } else {
       // Request was not successful
       setIsLoading(false); 
       console.log('Request was not successful');
     }

     
    // debugger;
     //console.log(isSuccess);
     
   } catch (error) {
     console.error('Error retrieving RSU config:', error);
   }



   

 }


 const updateClear = async (id,remarks) => {
   setIsLoading(true); 
  console.log(remarks)
 // debugger;
   
 const payload = JSON.stringify({
  id:id,
  remarks:remarks
});

   try {
   
     const response = await getClearALERT(payload);
     const isSuccess = response.status;


     if (isSuccess >= 200 && isSuccess < 300) {
      // Request was successful
      setIsModalOpenclear(false);
       setIsLoading(false); 
     fetchData();
      console.log('Request was successful');
    } else {
      // Request was not successful
      setIsLoading(false); 
      console.log('Request was not successful');
    }


     
   } catch (error) {
     console.error('Error retrieving RSU config:', error);
   }



 }




 const getTimeDifference = (ts) => {
   if (!ts) {
     return { hours: 0, minutes: 0 }; // Return 0 hours and 0 minutes for invalid or missing ts values
   }

   const currentTime = new Date();
   const itemTime = new Date(ts); // Convert epoch time to milliseconds
   const timeDifference = currentTime.getTime() - itemTime.getTime();

   const hours = Math.floor(timeDifference / (1000 * 60 * 60));
   const minutes = Math.floor((timeDifference / (1000 * 60)) % 60);

   return { hours, minutes };
 };
 const fetchData = async () => {
 
   const response1 = [];
       try {
        //debugger
         const responseSData = await getALLALERT();
         //debugger;
         if (responseSData.length > 0) {
           response1.push(responseSData);
         }
         
       } catch (error) {
         console.error('Error RSU Alerts:', error);
       }
   const response = response1.reduce((accumulator, item) => {
       return accumulator.concat(item);
   }, []);
  setCombinedData(response);
  //debugger;
   setIsLoading(false); 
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

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));


 useEffect(() => {
   setIsLoading(true); 
   fetchData();
   const intervalId = setInterval(() => {
     fetchData();
   }, 120000); // call every 120 seconds

   return () => clearInterval(intervalId);
   // eslint-disable-next-line 
 }, []);
 
 const handleChangePage = (event, newPage) => {
   setPage(newPage);
 };
 const handleChangeRowsPerPage = (event) => {
   setRowsPerPage(parseInt(event.target.value, 10));
   setPage(0);
 };
 let filteredGearsCountTable = 0;
//  combinedData.reduce((count, item) => {
  
//    const filteredGears = item.gears.filter(
//      (gear) =>
//        ((gear.gearType === 0 || gear.gearType === 1 || gear.gearType === 3 || gear.gearType === 4 || gear.gearType === 5) &&
//          Math.min(...item.channels.map((channel) => channel.minfv)) >= item.rms) ||
//        Math.min(...item.channels.map((channel) => channel.maxfv)) <= item.rms
//    );
//    if (filteredGears.length > 0) {
//      return (filteredGearsCountTable += 1);
//    } else {
//      return count;
//    }
//  }, 0);




 return (
   <>
   {isLoading ? (
     // Render loading GIF or spinner here
     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
       <CircularProgress />
     </div>
   ) : (
   <Grid sx={{ maxWidth: '100%', maxHeight: '100%', border: '1px solid black' }}>
            <ACKModal open={isModalOpen} onClose={handleCloseModal} />

             <ClearModal open={isModalOpenclear} onClose={handleCloseModalClear} />          
  
     <TableContainer component={Paper} sx={{ height: '500px', overflow: 'auto' }}>
       
       <Table size="small" sx={{ minWidth: 650 }} aria-label="simple table">
         <TableHead>
           <TableRow>
           <StyledTableCell align="center">S.No</StyledTableCell>
          
           
             <StyledTableCell align="center">Location</StyledTableCell>
             <StyledTableCell align="center">Gear Type</StyledTableCell>
             <StyledTableCell align="center">Point Name</StyledTableCell>
             <StyledTableCell align="center">Current</StyledTableCell>

             {/* <TableCell align="center">Alarm Name</TableCell>
             
             <TableCell align="center">Trigger Val</TableCell> */}
             {/* <TableCell align="center">Ack By</TableCell> */}
             
             <StyledTableCell align="center">Voltage</StyledTableCell>
             <StyledTableCell align="center">Reason</StyledTableCell>
             <StyledTableCell align="center">Active Duration</StyledTableCell>
             
             <StyledTableCell align="center">Ack Time</StyledTableCell>
             <StyledTableCell align="center">Ack By</StyledTableCell>
             <StyledTableCell align="center">Cleared On</StyledTableCell>
             <StyledTableCell align="center">Cleared By</StyledTableCell>
             <StyledTableCell align="center">Date/Time</StyledTableCell>
             <StyledTableCell align="center">Remarks</StyledTableCell>
             <StyledTableCell align="center">Action</StyledTableCell>
             {/* <TableCell align="center">Update On</TableCell> */}
           </TableRow>
         </TableHead>

         <TableBody>
           {combinedData &&
             combinedData
               .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
               .map((item, index) => {
         
                //  const filteredGears = item.gears.filter(
                //    (gear) =>
                //      gear.gearType === 1 || gear.gearType === 3 || gear.gearType === 4 || gear.gearType === 5
                //  );
                //  if (filteredGears.length === 0) {
                //    return null; // Skip rendering if there are no gears with gearType === 3
                //  }

                 // const minfv = Math.min(...item.channels.map((channel) => channel.minfv));
                 // const maxfv = Math.max(...item.channels.map((channel) => channel.maxfv));


                 //if (item.channels.some((channel) => channel.unit.toLowerCase() === 'v') &&     minfv >= (item.rms * 1).toFixed(2) || maxfv <= (item.rms * 1).toFixed(2)   ) {

                   // Rendering logic for 'v' unit
                   return (
                     <StyledTableRow key={index}>
                       <TableCell align="center">
                       {index+1}
                         </TableCell>
                      
                     


                       {/* <TableCell align="center">
 <span

 >
  
   <div
     style={{
       backgroundColor:
         item.faultStatus === "Critical"
           ? "f76868"
           : item.faultStatus === "Under Volt"
           ? "yellow"
           
           : "white", // Set text color based on background color
     
     }}
   >
      {item.faultStatus}
   
   </div>
 </span>
</TableCell> */}

                       <TableCell align="center">{item.loc_code}</TableCell>

                   
                           <TableCell align="center">
                             {(() => {
                               switch (item.gearType) {

                                 case "0":
                                   return 'Point Machine';
                                 case "1":
                                   return 'Track Circuit - Relay End';
                                 case "2":
                                   return 'Track Circuit - Feed End';
                                 case "3":
                                   return 'LED Signal';
                                 case "4":
                                   return 'Axle Counter';
                                 case "5":
                                   return 'L C Gate';
                                 default:
                                   return 'N/A';
                               }
                             })()}
                           </TableCell>
                           {/* <TableCell align="center">{gear.gearName || 'N/A'}</TableCell>  */}
                       
                       
                         
                           <TableCell align="center">{item.aspect}</TableCell>
                        
                     
                       
                           <TableCell align="center">{item.rms || 'N/A'}</TableCell>
                        
                        
                     

                     


                       <TableCell align="center">
                       <TableCell align="center">{item.peak || 'N/A'}</TableCell>
                     {/* {item.gears.map((gear) => {
                       if (gear.gearName.toLowerCase() === 'current' || gear.gearName.toLowerCase() === 'voltage') {
                         const channel = item.channels.find((channel) => channel.id === gear.channel);
                         if (channel && channel.unit.toLowerCase() === 'ma' || channel.unit.toLowerCase() === 'a') {
                           return ((item.peak * 1000).toFixed(2)) + " " + channel.unit;
                         } else {
                           return (item.peak * 1).toFixed(2)+ " " + channel.unit;
                         }
                       } else {
                         return '-';
                       }
                     })} */}
                   </TableCell> 

                   <TableCell align="center">
                       {item.alertType}
                         </TableCell>

                       <TableCell align="center">
                          {item.cleared_on
   ? item.cleared_on ?  `${getTimeDifference(item.ts).hours} hrs ${getTimeDifference(item.ts).minutes} mins` : 'N/A'
   : item.ts ? `${getTimeDifference(item.ts).hours} hrs ${getTimeDifference(item.ts).minutes} mins` : 'N/A' }
                       </TableCell>

                      
                       <TableCell align="center">
 {item.acknowlegeon
   ? new Date(parseInt(item.acknowlegeon)).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
   : '-'}
</TableCell>

                       <TableCell align="center">{item.acknowledgeby}</TableCell>
                      
                       <TableCell align="center">
 {item.cleared_on
   ? new Date(parseInt(item.cleared_on)).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
   : '-'}
</TableCell>


                       {/* <TableCell align="center">  {new Date(item.cleared_on).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}</TableCell> */}
                       
                       <TableCell align="center">{item.cleared_by}</TableCell>
                       <TableCell align="center">
                         {new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}
                       </TableCell>
                       <TableCell align="center">{item.remarks}</TableCell>


                       <TableCell align="center">
                         <div style={{ display: 'flex', gap: '1px' }}>


                       
                         {item.acknowlegeon !== null ? 
  null :
  (
    <Button 
    size="small" 
    variant="contained" 
    color="primary" 
    onClick={() => handleOpenModal(item.id)} 
    style={{ backgroundColor: '#007bff', color: '#ffffff' }}
  >
    ACK
  </Button>
  )
}


{item.acknowlegeon !== null && item.cleared_on === null ? (
  <Button
    size="small"
    variant="contained"
    onClick={() => handleOpenModalClear(item.id)}
    style={{ backgroundColor: 'grey' }}
  >
    Clear
  </Button>
) : (
  null
)}



                           {/* <Button size="small" variant="contained"   onClick={() => handleOpenModal(item.rsu_id, item.ts)} style={{ backgroundColor: 'grey' }}>
                             Ack
                           </Button> 
                           <Button size="small" variant="contained" onClick={() => handleOpenModalClear(item.rsu_id, item.ts)} style={{ backgroundColor: 'grey' }}>
                             Clear
                           </Button>*/}
                         </div>
                      
                       </TableCell>



                     </StyledTableRow>
                   );
                   
                 
               })}
         </TableBody>
  
       </Table>

       {/* </Grid>
       <Grid item lg={12} md={12} sm={12} xs={12}> */}
       <TablePagination
         rowsPerPageOptions={[10, 25, 50]}
         component="div"
         count={combinedData.length} // Total number of rows
         rowsPerPage={rowsPerPage}
         page={page}
         onPageChange={handleChangePage}
         onRowsPerPageChange={handleChangeRowsPerPage}
         style={{ position: 'sticky', bottom: 0, background: 'white' }}
       />
     </TableContainer>

   </Grid>
   
   )}
   </>
 );
};

export default CriticalTable;
