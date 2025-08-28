import { Box, Button, Divider, IconButton, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TextField, Tooltip } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { utils as XLSXUtils, writeFile as writeExcelFile } from 'xlsx';

import { CSVExport } from 'components/third-party/ReactTable';
import { TableChart as ExcelIcon } from '@mui/icons-material';
import MainCard from 'components/MainCard';
import PdfIcon from '@mui/icons-material/PictureAsPdf';
import axios from 'utils/axios.js';
import { getGroupinfo } from '_api/rsuAPI';
import jsPDF from 'jspdf';
import useAuth from 'hooks/useAuth';
import { useTheme } from '@mui/material/styles';

;


export default function GearList() {
  const Groupinfo = getGroupinfo();
  const [searchTerm, setSearchTerm] = useState('');
  const [totalRows, setTotalRows] = useState([]);
  const [staticData, setStaticData] = useState([]);
  const { getUsersInGroup } = useAuth();
  const theme = useTheme();
  const [page, setPage] = useState(0);
  const [tableHeaders, setTableHeaders] = useState([]); // Table headers state
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // Call fetchData every 30 seconds
    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []);



  const fetchData = async () => {
    try {
      const response = await axios.post('/devconfig/sam');
      const rsuData = response.data;
      let rowIndex = 1; 
      const rowArray = [];
      Object.entries(rsuData).forEach(([key, rsuObjects]) => {
        const row = Array(20).fill("--"); // Initialize row with '--'
        row[0] = rowIndex++;
        row[1] = key; // RSU ID
        let gearNameAdded = false;
        let locationAdded = false;
        rsuObjects.forEach(obj => {
          if (!gearNameAdded && obj.GearName !== "-") {
            row[2] = obj.GearName;
            gearNameAdded = true;
          }
          if (!locationAdded && obj.Location ) { //&& obj.Pin.startsWith("CC")
            row[3] = obj.Location;
            locationAdded = true;
          }
          let pinIndex;
          switch (obj.Pin) {
            case "CC1":
              pinIndex = 4;
              break;
            case "CC2":
              pinIndex = 5;
              break;
            case "CC3":
              pinIndex = 6;
              break;
            case "CC4":
              pinIndex = 7;
              break;
            case "CC5":
              pinIndex = 8;
              break;
            case "CC6":
              pinIndex = 9;
              break;
            case "CC7":
              pinIndex = 10;
              break;
            case "CC108":
              pinIndex = 11;
              break;
            case "VC0":
              pinIndex = 12;
              break;
            case "VC1":
              pinIndex = 13;
              break;
            case "VC2":
              pinIndex = 14;
              break;
            case "VC3":
              pinIndex = 15;
              break;
            case "VC4":
              pinIndex = 16;
              break;
            case "VC5":
              pinIndex = 17;
              break;
            case "VC6":
              pinIndex = 18;
              break;
            case "VC7":
              pinIndex = 19;
              break;
            default:
              pinIndex = -1; // Invalid pin
          }
          if (pinIndex !== -1) {
            row[pinIndex] = obj.Name;
          }
        });
        rowArray.push(row);
      });
     
      setStaticData(rowArray)
     
      setTotalRows(rowArray.length)
      setTableHeaders([
        'S.No',
        'RSU ID',
        'Gear Type',
        'Gear Name',
        'CH1',
        'CH2',
        'CH3',
        'CH4',
        'CH5',
        'CH6',
        'CH7',
        'CH8',
        'CH1',
        'CH2',
        'CH3',
        'CH4',
        'CH5',
        'CH6',
        'CH7',
        'CH8',
      ]);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = event => {
    setSearchTerm(event.target.value);
  };

  const filteredData = staticData.filter(row =>
    row.some(cell =>
      cell.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleExportToCSV = () => {
    const csvData = staticData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gear-list.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <>
     <MainCard content={false} title="&nbsp;">
     <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2, marginLeft: 2 }}>
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <IconButton variant="contained" onClick={handleExportToCSV}>
        {!staticData.length ? null : (
          <CSVExport
            data={[tableHeaders, ...staticData]}
            filename={'Gear_List.csv'}
          />
        )}
      </IconButton>
    </Box>
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <TextField
        label="Search"
        variant="outlined"
        size="small"
        value={searchTerm}
        onChange={handleSearchChange}
      />
    </Box>
  </Box>
  <TableContainer sx={{ maxHeight: 'calc(100vh - 350px)' }}>
          <Table aria-label="sticky table">
            <TableHead
              sx={{
                '& th': {
                  borderTop: `1px solid ${theme.palette.divider}`,
                  borderBottom: `2px solid ${theme.palette.divider} !important`
                }
              }}
            >

              <TableRow >
                <TableCell  align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }} colSpan={4}>
                  &nbsp;
                </TableCell>
                <TableCell colSpan={4}  align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  Voltage (110 AC)
                </TableCell>
                <TableCell colSpan={4}  align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  Voltage (24 DC)
                </TableCell>
                <TableCell colSpan={4}  align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  Current  3A/10 A
                </TableCell>
                <TableCell colSpan={4}  align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  Current  600mA
                </TableCell>
              </TableRow>





              <TableRow>
              <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                S.No
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  RSU ID
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  Gear Type
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  Gear Name
                </TableCell>
              
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC1
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC2
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC3
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC4
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC5
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC6
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC7
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  VC8
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH1
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH2
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH3
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH4
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH5
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH6
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH7
                </TableCell>
               <TableCell align="center" style={{ position: 'sticky', top: 0, backgroundColor: '#fff', zIndex: 1 }}>
                  CH8
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
            {(rowsPerPage > 0
                ? filteredData.slice(
                    page * rowsPerPage,
                    page * rowsPerPage + rowsPerPage
                  )
                : filteredData
              ).map((row, rowIndex) => (
                <TableRow
                  key={rowIndex}
                  className={rowIndex % 2 === 0 ? 'even' : 'odd'}
                >
                  {row.map((cell, cellIndex) => (
                    <TableCell key={cellIndex}>{cell}</TableCell>
                  ))}
               
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 100]}
          component="div"
          count={totalRows}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </MainCard>
    </>
  );
}
