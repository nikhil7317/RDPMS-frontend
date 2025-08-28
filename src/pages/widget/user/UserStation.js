import React, { useEffect, useState }  from 'react';
import CancelIcon from '@mui/icons-material/Cancel';
import {Alert} from  '@mui/material';
import { getRSUListByUserStation } from '_api/rsuAPI';
// material-ui
import { useTheme } from '@mui/material/styles';
import {
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Select,
  MenuItem,
  Chip,
  OutlinedInput,
  Tooltip,
  Card,
  CardContent,
  InputLabel,
  Button
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
// project imports
import MainCard from 'components/MainCard';
import { CSVExport } from 'components/third-party/ReactTable';
import useAuth from 'hooks/useAuth';
import SaveIcon from '@mui/icons-material/Save';

import { getGroupinfo } from '_api/rsuAPI';
// ==============================|| MUI TABLE - STICKY HEADER ||============================== //

export default function UserStation() {

  const zoneInfoValues = [];

for (let i = 21; i <= 41; i++) {
  zoneInfoValues.push(`RSU_${i}`);
}

 
const Groupinfo = getGroupinfo();
  const [users, setUsers] = useState([]);
  const { getUsersInGroup } = useAuth();
  const [responseData, setResponseData] = useState([]);
  const [isZoneInfoUpdated, setIsZoneInfoUpdated] = useState(false);
  const [userZoneInfoOptions, setUserZoneInfoOptions] = useState([]);
 const [selectedZoneInfo, setSelectedZoneInfo] = useState('');
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState('');
  const theme = useTheme();
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [editRowIndex, setEditRowIndex] = useState(-1);
  const [editedValues, setEditedValues] = useState({});
  const handleEditIconClick = (index) => {
    setEditRowIndex(index);
   // console.log(selectedZoneInfo);
    
   // const user = users[index];
   // const selectedZoneInfo = user.Attributes.find((attr) => attr.Name === 'zoneinfo')?.Value;
    //const selectedValues = selectedZoneInfo ? selectedZoneInfo.split(',') : [];
    const selectedValues = responseData.map((data) => data.rsu_id);
    setEditedValues({
      ...editedValues,
      [index]: selectedValues,
    });
  };
 const handleSaveEdit = async(index) => {
    // Perform the save logic for the edited value
  const editedValue = editedValues[index];
  const editedValueString = editedValue.join(',');

    // ... Perform save logic here ...
    // After saving, update the users state with the updated value
    let payload = null;
    let currentEpochTime = responseData.map((data) => data.ts)[0]; // Convert to seconds

    const selUser = selectedUser;
    const selStation = selectedZoneInfo;

    if(!currentEpochTime)
    {
      currentEpochTime = Math.floor(Date.now() / 1000); // Convert to seconds
      payload = JSON.stringify({
        add_rsu: {
          ts:currentEpochTime,
          rsu_uname:selUser+'_'+selStation,
          rsu_id:editedValueString,
          station:selStation
        }
      });
    }else{
      payload = JSON.stringify({
        add_rsu: {
          ts:currentEpochTime,
          rsu_uname:selUser+'_'+selStation,
          rsu_id:editedValueString,
          station:selStation
        }
      });
    }

    
   
   
    try {
      console.log(payload)
      const response = await getRSUListByUserStation(payload);
     
      setResponseData(response);
      console.log(responseData)
    } catch (error) {
      console.error('Error retrieving RSU config:', error);
    }
    // handleZoneInfoUpdate(editedValue,email)
    // setUsers((prevUsers) =>
    //   prevUsers.map((user, i) => {
    //     if (i === index) {
    //       return {
    //         ...user,
    //         Name: editedValue,
    //       };
    //     }
    //     return user;
    //   })
    // );
    // Reset edit mode
    setEditRowIndex(-1);
    setEditedValues((prevEditedValues) => {
      //delete prevEditedValues[index];
      return prevEditedValues;
    });
  };

 


  const handleEditInputChange = (event, index) => {
   
    const selectedOptions = Array.from(event.target.value || []);
  setEditedValues((prevEditedValues) => ({
    ...prevEditedValues,
    [index]: selectedOptions,
  }));
  };
  const handleCancelEdit = (index) => {
    setEditRowIndex(-1);
    setEditedValues((prevEditedValues) => {
      delete prevEditedValues[index];
      return prevEditedValues;
    });
  };
  

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
 const handleButtonClick = async ()  =>{
      const selUser = selectedUser;
      const selStation = selectedZoneInfo;
      //debugger;
      const payload = JSON.stringify({
        rsu_by_uname: {
          rsu_uname:selUser+'_'+selStation
        }
      });
      try {
      
        let response = await getRSUListByUserStation(payload);
       
        if (response.length === 0) {
            const arr_res = "{ts: , station: '', rsu_id: '', 'rsu_uname' : ''}";
            response.push(arr_res);
        }
        setResponseData(response);
        
        console.log(responseData)
      } catch (error) {
        console.error('Error retrieving RSU config:', error);
      }
     // console.log(selUser+selStation)
 }
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event?.target?.value);
    setPage(0);
  };

  // table data
  //const groupName = 'ndls_div'
  let groupName;
  // table data
  if (Groupinfo) {

   groupName = Groupinfo.split(',');
  }
  
  
  useEffect(() => {
    if (isZoneInfoUpdated) {
      const timer = setTimeout(() => {
        setIsAlertVisible(false);
      }, 3000);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [isZoneInfoUpdated]);

  useEffect(() => {
    const getUsersInGroupC = async () => {
      try {   let userResponse  = [];
        // Call the API or function to retrieve users in the group
        for (const data of groupName) {
          const users = await getUsersInGroup(data);
          //userResponse = userResponse.concat(users);
          const uniqueUsers = users.filter((user, index, self) => {
            return index === self.findIndex((u) => (
              u.Username === user.Username
            ));
          });
          userResponse = userResponse.concat(uniqueUsers);
        }

      //  userResponse = [...new Set(userResponse)];
   
        setUsers(userResponse);
        setIsZoneInfoUpdated(false); // Reset the state after fetching data
      } catch (error) {
        console.log('Error retrieving users in group:', error);
      }
    };

    getUsersInGroupC();
  }, [groupName,isZoneInfoUpdated]);
  const handleZoneInfoSelectChange = (event) => {
    const selectedZoneInfo = event.target.value;
    setSelectedZoneInfo(selectedZoneInfo);
  };
  const filteredUsers = users.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleUserSelectChange = (event) => {
    setSelectedUser(event.target.value);
     // Retrieve corresponding zoneinfo for the selected user
  const user = filteredUsers.find((user) => user.Username === event.target.value);
  const zoneInfo = user?.Attributes.find((attr) => attr.Name === 'zoneinfo')?.Value;
  setSelectedZoneInfo(zoneInfo || '');
  const zoneInfoOptions = zoneInfo ? zoneInfo.split(',') : [];
  setUserZoneInfoOptions(zoneInfoOptions);


  };

  return (
    <>
      <Card>
      <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
      {/* Your card content here */}

      <InputLabel  sx={{ marginRight:'5px' }} id="select-option-label">Select User</InputLabel>
        <Select
          labelId="select-option-label"
          id="select-option"
          value={selectedUser}
          onChange={handleUserSelectChange}
          sx={{width:'200px',marginRight:'10px'}}
         
        
         
        >
          {filteredUsers.map((user)  => (
            <MenuItem key={user.Username} value={user.Username}>
              {user.Username}
            </MenuItem>
          ))}
        </Select>
        <InputLabel  sx={{ marginRight:'5px' }} id="select-option-label">Select Station</InputLabel>
        <Select
  labelId="select-zoneinfo-label"
  id="select-zoneinfo"
  value={selectedZoneInfo}
  onChange={handleZoneInfoSelectChange}
  sx={{ width: '200px',marginRight:'10px' }}
>
  {userZoneInfoOptions.map((option) => (
    <MenuItem key={option} value={option}>
      {option}
    </MenuItem>
  ))}
</Select>
<Button variant="contained" onClick={handleButtonClick}>Submit</Button>
    </CardContent>
  </Card>
    <MainCard content={false} title="&nbsp;" secondary={<CSVExport data={filteredUsers} filename={'sticky-table-data.csv'} />}>
      {/* table */}

    


      {isAlertVisible && (
  <Alert severity="success" onClose={() => setIsAlertVisible(false)}>
    Zone info updated successfully
  </Alert>
)}
      <TableContainer sx={{ maxHeight: 430 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead
            sx={{
              '& th': {
                borderTop: `1px solid ${theme.palette.divider}`,
                borderBottom: `2px solid ${theme.palette.divider} !important`
              }
            }}
          >
           <TableRow>
            <TableCell>Devices Assingned</TableCell>
          
            <TableCell>Edit</TableCell>
          
          </TableRow>

          </TableHead>
          <TableBody>
  {responseData.map((user,index) => (
    <TableRow key={user.rsu_uname}>

      {/* <TableCell>{user.rsu_uname}</TableCell> */}
 
     
      <TableCell>
                    {editRowIndex === index ? (
                     <Select
                     multiple
                     value={editedValues[index] || []} // Use the editedValues state for pre-selected values
                     onChange={(event) => handleEditInputChange(event, index)}
                     input={<OutlinedInput label="ZoneInfo" />}
                     renderValue={(selected) => (
                      <div>
                        {selected.map((value) => (
                          <Chip key={value} label={value} />
                        ))}
                      </div>
                    )} 
                     style={{ width: '100%' }}
                   >
                       {zoneInfoValues.map((value) => (
        <MenuItem key={value} value={value}>
          {value}
        </MenuItem>
      ))}
                  
                      </Select>
                    ) : (
                      user.rsu_id
                    )}
                  </TableCell>
          <TableCell>
            {editRowIndex === index ? (
              <>
               <Tooltip title="Save" placement="top">
              <IconButton onClick={() => handleSaveEdit(index)}>
              <SaveIcon sx={{ color: 'success.main' }} />
              </IconButton>
              </Tooltip>
              <Tooltip title="Cancel" placement="top">
              <IconButton onClick={() => handleCancelEdit(index)}>
              <CancelIcon sx={{ color: 'warning.main' }} />
              </IconButton>
              </Tooltip>
            </>
             
            ) : (
              <Tooltip title="Edit" placement="top">
              <IconButton onClick={() => handleEditIconClick(index)}>
                <EditIcon  sx={{ color: 'error.main' }} />
              </IconButton>
              </Tooltip>
            )}
          </TableCell>
      
    </TableRow>
  ))}
</TableBody>
        </Table>
      </TableContainer>
      <Divider />
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={filteredUsers.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </MainCard>
    </>
  );
}
