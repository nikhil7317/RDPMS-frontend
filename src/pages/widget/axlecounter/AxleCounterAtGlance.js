import 'jspdf-autotable';

import { TableChart as ExcelIcon, PictureAsPdf as PdfIcon } from '@mui/icons-material';
import { IconButton, Tooltip } from '@mui/material';
import React, { useEffect, useMemo, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TableSortLabel } from '@mui/material';
import { utils as XLSXUtils, writeFile as writeExcelFile } from 'xlsx';

import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import axiosInstance from 'utils/axiosAWS';
import jsPDF from 'jspdf';

//import { saveAs } from 'file-saver';

const AxleCounterAtGlance = () => {
  const [responseData, setResponseData] = useState([]);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState('');
  const [order, setOrder] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');

  //  const [filteredData, setFilteredData] = useState([]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSortRequest = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrderBy(property);
    setOrder(isAsc ? 'desc' : 'asc');
  };
  const fetchData = async () => {
    try {
      const currentDate = new Date();

      // Set the time to 00:00:00
      currentDate.setHours(0, 0, 0, 0);

      // Get the start datetime in epoch format
      const startDatetimeEpoch = Math.floor(currentDate.getTime());

      // Set the time to 23:59:59
      currentDate.setHours(23, 59, 59, 999);

      // Get the end datetime in epoch format
      const endDatetimeEpoch = Math.floor(currentDate.getTime());
      const payload = JSON.stringify({
        direct: {
          ts_start: startDatetimeEpoch,
          ts_end: endDatetimeEpoch,
          limit: 1000,
          rsu_id: 'RSU_38',
          sort_order: false
        }
      });
      const response = await axiosInstance.post('/query', payload);
      //  console.log('response is ' + JSON.stringify('response is ' + response));
      // Process the response
      // console.log(response.data);
      setResponseData(response.data.result);
    } catch (error) {
      // Handle errors
      setError(error);
      console.error(error);
    }

    // const header = {
    //   'Content-Type': 'application/json',
    //   Authorization: 'Bearer ' + localStorage.getItem('serviceToken')
    // };

    // try {
    //   const api = await axios.post('https://h3edg0faha.execute-api.ap-south-1.amazonaws.com/query', payload1, {
    //     headers: header,
    //     responseType: 'json'
    //   });
    //   setResponseData(api.data.result);
    //   setError(null);
    // } catch (error) {
    //   setError(error.message);
    //   console.log(error);
    // }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchData();
    }, 10000); // call every 5 seconds

    return () => clearInterval(intervalId);
  }, []);
  const sortedData = useMemo(() => {
    return (
      responseData
        // .filter((data) => data.peak >= 22.0 && data.peak <= 31.5)
        .filter((data) => {
          if (searchTerm === '') return true;
          // Filter based on your desired criteria (e.g., station_code, rsu_id)
          return (
            data.station_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            data.rsu_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            data.temperature.toString().includes(searchTerm)
          );
        })
        .sort((a, b) => {
          if (orderBy === 'serialno') {
            return order === 'asc' ? a.serialno - b.serialno : b.serialno - a.serialno;
            // Use "serial_no" instead of "serialno" for sorting
          }
          if (orderBy === 'peak') {
            return order === 'asc' ? a.peak - b.peak : b.peak - a.peak;
          }
          if (orderBy === 'rms') {
            return order === 'asc' ? a.rms - b.rms : b.rms - a.rms;
          }
          if (orderBy === 'humidity') {
            return order === 'asc' ? a.humidity - b.humidity : b.humidity - a.humidity;
          }
          if (orderBy === 'station_code') {
            return order === 'asc' ? a.station_code.localeCompare(b.station_code) : b.station_code.localeCompare(a.station_code);
          }
          if (orderBy === 'temperature') {
            return order === 'asc' ? a.temperature - b.temperature : b.temperature - a.temperature;
          }
          if (orderBy === 'rsu_id') {
            return order === 'asc' ? a.rsu_id - b.rsu_id : b.rsu_id - a.rsu_id;
          }
          if (orderBy === 'channel') {
            return order === 'asc' ? a.channel - b.channel : b.channel - a.channel;
          }
          if (orderBy === 'ts') {
            return order === 'asc' ? new Date(a.ts) - new Date(b.ts) : new Date(b.ts) - new Date(a.ts);
          }
          return 0;
        })
    );
  }, [responseData, orderBy, order, searchTerm]);

  const handleSearchInputChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleExportToExcel = () => {
    const worksheet = XLSXUtils.json_to_sheet(responseData);
    const workbook = XLSXUtils.book_new();
    XLSXUtils.book_append_sheet(workbook, worksheet, 'Data');
    writeExcelFile(workbook, 'Axle_Counter.xlsx');
  };
  const handleExportToPDF = () => {
    const doc = new jsPDF();
    const tableData = responseData.map((data) => [
      data.peak?.toString() || '',
      data.rms?.toString() || '',
      data.humidity?.toString() || '',
      data.station_code || '',
      data.temperature?.toString() || '',
      data.rsu_id || '',
      data.channel?.toString() || '',
      data.updated_on || ''
    ]);

    doc.autoTable({
      head: [['Peak', 'RMS', 'Humidity', 'Station Code', 'Temperature', 'RSU ID', 'Channel', 'Updated On']],
      body: tableData
    });

    doc.save('Axle_Counter.pdf');
  };

  return (
    <>
      {error && <div>{error}</div>}
      <div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <Tooltip title="Export to Excel">
            <IconButton onClick={handleExportToExcel}>
              <ExcelIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Export to PDF">
            <IconButton onClick={handleExportToPDF}>
              <PdfIcon />
            </IconButton>
          </Tooltip>
          <TextField
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchInputChange}
            style={{ marginLeft: 'auto' }}
          />
        </div>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650, fontFamily: 'Arial' }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'serialno'}
                    direction={orderBy === 'serialno' ? order : 'asc'}
                    onClick={() => handleSortRequest('serialno')}
                  >
                    Serial No
                  </TableSortLabel>
                </TableCell>

                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'peak'}
                    direction={orderBy === 'peak' ? order : 'asc'}
                    onClick={() => handleSortRequest('peak')}
                  >
                    peak voltage
                  </TableSortLabel>
                </TableCell>

                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'rms'}
                    direction={orderBy === 'rms' ? order : 'asc'}
                    onClick={() => handleSortRequest('rms')}
                  >
                    rms current
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'humidity'}
                    direction={orderBy === 'humidity' ? order : 'asc'}
                    onClick={() => handleSortRequest('humidity')}
                  >
                    humidity
                  </TableSortLabel>
                </TableCell>

                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'station_code'}
                    direction={orderBy === 'station_code' ? order : 'asc'}
                    onClick={() => handleSortRequest('station_code')}
                  >
                    station code
                  </TableSortLabel>
                </TableCell>

                {/* ... */}
                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'temperature'}
                    direction={orderBy === 'temperature' ? order : 'asc'}
                    onClick={() => handleSortRequest('temperature')}
                  >
                    temperature
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'rsu_id'}
                    direction={orderBy === 'rsu_id' ? order : 'asc'}
                    onClick={() => handleSortRequest('rsu_id')}
                  >
                    rsu_id
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'channel'}
                    direction={orderBy === 'channel' ? order : 'asc'}
                    onClick={() => handleSortRequest('channel')}
                  >
                    channel
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">
                  <TableSortLabel
                    active={orderBy === 'ts'}
                    direction={orderBy === 'ts' ? order : 'asc'}
                    onClick={() => handleSortRequest('ts')}
                  >
                    Updated On
                  </TableSortLabel>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((data, index) => (
                <TableRow key={index} sx={{ '&:last  -child td, &:last-child th': { border: 0 } }}>
                  {/* <TableCell component="th" scope="row">
                  {data.ts}
                </TableCell> */}
                  <TableCell align="center">{page * rowsPerPage + index + 1}</TableCell>
                  {/* <TableCell align="center">{new Date(data.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</TableCell> */}

                  <TableCell align="center">{data.peak}</TableCell>
                  {/* <TableCell align="center">{data.cfg_id}</TableCell> */}
                  <TableCell align="center">{data.rms}</TableCell>
                  {/* <TableCell align="center">{data.ttl}</TableCell> */}
                  <TableCell align="center">{data.humidity}</TableCell>
                  {/* <TableCell align="center">{data.aws_ts}</TableCell> */}
                  {/* <TableCell align="center">{data.station_code}</TableCell> */}
                  <TableCell align="center">ROK</TableCell>
                  <TableCell align="center">{data.temperature}</TableCell>
                  <TableCell align="center">{data.rsu_id}</TableCell>
                  <TableCell align="center">{data.channel}</TableCell>
                  <TableCell align="center">{new Date(data.ts).toLocaleString('en-GB')}</TableCell>
                  {/* <TableCell align="right">{data.protein}</TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[10, 25, 50, 100]}
            component="div"
            count={sortedData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>
      </div>
    </>
  );
};

export default AxleCounterAtGlance;
