// import CancelIcon from '@mui/icons-material/Cancel';
//import MainApi from './UserApi'
import { Alert, Button, Stack } from '@mui/material';
import {
  Box,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField
} from '@mui/material';
import { Link, Link as RouterLink } from 'react-router-dom';
import React, { useEffect, useRef, useState } from 'react';
import { utils as XLSXUtils, writeFile as writeExcelFile } from 'xlsx';

import { CSVExport } from 'components/third-party/ReactTable';
import DownloadIcon from '@mui/icons-material/Download';
import { TableChart as ExcelIcon } from '@mui/icons-material';
import ItemComment from 'sections/apps/kanban/Board/ItemComment';
import MainCard from 'components/MainCard';
import Paper from '@mui/material/Paper';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import Tooltip from '@mui/material/Tooltip';
import autoTable from 'jspdf-autotable';
import axios from 'utils/axios.js';
import jsPDF from 'jspdf';
import { styled } from '@mui/material/styles';
import  { tableCellClasses } from '@mui/material/TableCell';
import { useNavigate } from 'react-router-dom';
// material-ui
import { useTheme } from '@mui/material/styles';

// import { utils as XLSXUtils, writeFile as writeExcelFile } from 'xlsx';
// ==============================|| MUI TABLE - STICKY HEADER ||============================== //

export default function UserList() {
  // const zoneInfoValues = ['NDLS', 'ROK'];
  
  const [searchTerm, setSearchTerm] = useState('');
  // const Groupinfo = getGroupinfo();
  const [data, setData] = useState([])
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [filterresult, setfilterresult] = useState([]);
  const theme = useTheme()
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const tableRef = useRef(null);

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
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

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  useEffect(() => {
    const fetchData = async () => {
      // Fetch data from your API and update the state
      try {
        // Set the Authorization header with the Bearer token
        const response = await axios.get('user/fetch', {
        });
       
        setData(response.data.users);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };
    fetchData();
  }, []);
  const enableUser = async (email) => {
    try {

      // Call the enable user API (e.g., /enableuser)
      const response = await axios.post('/user/enableuser', {
        email: email, // Pass the email in the request body
      });


      if (response.data.message) {
        // Update the user status in the state without refreshing the entire page
        setData((prevUsers) =>
          prevUsers.map((user) =>
            user.email === email ? { ...user, userstatus: 'enable' } : user
          )
        );
      }
    } catch (error) {
      console.error('Error enabling user:', error);
    }
  };
  const EditUser = (emailValue) => {

    navigate('/widget/edituser', { state: { emailValue } });
  };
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
  const disableUser = async (email) => {
    try {

      // Call the enable user API (e.g., /enableuser)
      const response = await axios.post('/user/disableuser', {
        email: email, // Pass the email in the request body
      }, {
        // headers: {
        //   'Content-Type': 'application/json',
        // },
      });

      // Handle the response as needed
      console.log('Enable User API Response:', response);
      if (response.data.message) {
        // Update the user status in the state without refreshing the entire page
        setData((prevUsers) =>
          prevUsers.map((user) =>
            user.email === email ? { ...user, userstatus: 'disable' } : user
          )
        );
      }
    } catch (error) {
      console.error('Error enabling user:', error);
    }

  };
  const filteredUsers = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const downloadPdf = () => {
    const unit = 'pt';
    const size = 'A4';
    const orientation = 'portrait';

    const marginLeft = 40;
    const doc = new jsPDF(orientation, unit, size);

    doc.setFontSize(10);

    const title = 'User List';
    const headers = [['SNo.', 'User', 'Email', 'Phone Number', 'Stations', 'User Status']];

    const tableData = searchTerm.length > 1 ? filterresult : data;

    const body = tableData.map((item, index) => [
      index + 1,
      item.username,
      item.email,
      item.userPhone,
      item.station,
      item.userstatus,
    ]);

    const content = {
      startY: 50,
      head: headers,
      body: body,
    };

    doc.text(title, marginLeft, 40);
    autoTable(doc, content);
    doc.save('userslist.pdf');
  };
  const handleExportToExcel = () => {
    const worksheet = XLSXUtils.json_to_sheet(data);
    const workbook = XLSXUtils.book_new();
    XLSXUtils.book_append_sheet(workbook, worksheet, 'Data');
    writeExcelFile(workbook, 'userList.xlsx');
  };
  return (
    

    
      <MainCard content={false}>
        <Box  sx={{marginBottom: '10px',marginTop: '10px'}}>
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
                <TextField label="Search" variant="outlined" value={searchTerm} style={{ marginBottom: '10px',marginRight: '10px' }} onChange={(e) => handleSearch(e)} />
              </Box>
             
            </Stack>
          </Stack>
        </Box>
        <TableContainer component={Paper}  sx={{ maxHeight: '600px', overflow: 'auto' ,border: '1px solid #ddd' }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead
            >
              <TableRow>
                <StyledTableCell align="center" >S.No</StyledTableCell>
                <StyledTableCell align="center">User</StyledTableCell>
                <StyledTableCell align="center">Email</StyledTableCell>
                <StyledTableCell align="center" >Phone Number</StyledTableCell>
                <StyledTableCell align="center" >Stations</StyledTableCell>

                <StyledTableCell align="center" >Section</StyledTableCell>


                <StyledTableCell align="center" >User Status</StyledTableCell>
                <StyledTableCell align="center">Action</StyledTableCell>
              </TableRow>

            </TableHead>
            <TableBody>
              {
                searchTerm.length > 1 ? (
                  filterresult.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((item, index) => (
                      <StyledTableRow key={index}>
                           <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                        <TableCell align="center" >{item.username}</TableCell>
                        <TableCell align="center" >{item.email}</TableCell>

                        <TableCell align="center" >{item.userPhone}</TableCell>
                        {/* <TableCell>{user.station.join(', ')}</TableCell> */}
                        <TableCell align="center" >{item.station}</TableCell>
                        <TableCell align="center">{item.section != null ? item.section : 'N/A'}</TableCell>

                        <TableCell align="center" >{item.userstatus}  </TableCell>

                        <TableCell align="center" >
                          <Stack direction="row" spacing={1} alignItems={"center"} justifyContent={"center"}>
                            <Tooltip title="Edit User">

                              <Button variant='contained' onClick={() => EditUser(item.email)}>Edit</Button>
                            </Tooltip>
                            {item.userstatus === 'enable' ? (
                              <Tooltip title="Disable User">
                                <Button variant="contained" sx={{ width: '1px', cursor: 'pointer' }} color="error" onClick={() => disableUser(item.email)}>
                                  Disable
                                </Button>
                              </Tooltip>
                            ) : (
                              <Tooltip title="Enable User">
                                <Button variant="contained" sx={{ width: '1px', cursor: 'pointer' }} color="success" onClick={() => enableUser(item.email)}>
                                  Disable
                                </Button>
                              </Tooltip>
                            )}
                          </Stack>
                        </TableCell>
                      </StyledTableRow>
                    ))
                ) : (
                  data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((user, index) => (
                    <StyledTableRow key={index}>
                        <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
                      <TableCell align="center" >{user.username}</TableCell>
                      <TableCell align="center" >{user.email}</TableCell>
                      <TableCell align="center" >{user.userPhone}</TableCell>
                      {/* <TableCell>{user.station.join(', ')}</TableCell> */}
                      <TableCell align="center" >{user.station}</TableCell>
                      <TableCell align="center">
  {user.section && user.section.length > 0 ? user.section.join(', ') : 'N/A'}
</TableCell>
                      <TableCell align="center" >{user.userstatus}  </TableCell>

                      <TableCell align="center" >
                        <Stack direction="row" spacing={1} alignItems={"center"} justifyContent={"center"}>
                          <Tooltip title="Edit User">

                            <Button variant='contained' onClick={() => EditUser(user.email)}>Edit</Button>
                          </Tooltip>
                          {user.userstatus === 'enable' ? (
                            <Tooltip title="Disable User">
                              <Button variant="contained" sx={{ width: '1px', cursor: 'pointer' }} color="error" onClick={() => disableUser(user.email)}>
                              Disable
                              </Button>
                            </Tooltip>
                          ) : (
                            <Tooltip title="Enable User">
                              <Button variant="contained" sx={{ width: '1px', cursor: 'pointer' }} color="success" onClick={() => enableUser(user.email)}>
                              Enable
                              </Button>
                            </Tooltip>
                          )}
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


      </MainCard>

  );
}
