import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { StyledTableCell, StyledTableRow } from './StyledComponents'; // Assuming you have styled components

import { getReportRSUData } from '_api/rsuAPI';

const DataTable = ({ rsuId, startTime, endTime }) => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const tableRef = useRef();

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await getReportRSUData(rsuId, startTime, endTime, page, rowsPerPage);
        setData(result.content);
        setTotalRows(result.totalElements);
      } catch (error) {
        console.error('Failed to fetch data', error);
      }
    };

    loadData();
  }, [rsuId, startTime, endTime, page, rowsPerPage]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const renderTableCell = (channel, unit, value) => (
    channel.unit.toLowerCase() === unit ? `${value.toFixed(2)}${channel.unit}` : '-'
  );

  return (
    <TableContainer component={Paper} sx={{ height: '600px', overflow: 'auto' }}>
      <Table ref={tableRef} sx={{ minWidth: 50 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <StyledTableCell align="center">S.No</StyledTableCell>
            <StyledTableCell align="center">Location</StyledTableCell>
            <StyledTableCell align="center">Unit 1 - Voltage</StyledTableCell>
            <StyledTableCell align="center">Unit 1 - Current</StyledTableCell>
            <StyledTableCell align="center">Unit 2 - Voltage</StyledTableCell>
            <StyledTableCell align="center">Unit 2 - Current</StyledTableCell>
            <StyledTableCell align="center">VPR Voltage</StyledTableCell>
            <StyledTableCell align="center">VPR Current</StyledTableCell>
            <StyledTableCell align="center">Humidity</StyledTableCell>
            <StyledTableCell align="center">Temperature</StyledTableCell>
            <StyledTableCell align="center">Update On</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, index) => (
            <StyledTableRow key={index}>
              <TableCell align="center">{index + 1 + page * rowsPerPage}</TableCell>
              <TableCell align="center">{item.station && item.station.loc_code}</TableCell>
              <TableCell align="center">{item.channels.find(channel => channel.name.toLowerCase() === "unit 1 - input voltage") ? renderTableCell(item.channels.find(channel => channel.name.toLowerCase() === "unit 1 - input voltage"), "v", item.rms) : '-'}</TableCell>
              <TableCell align="center">{item.channels.find(channel => channel.name.toLowerCase() === "unit 1 - input current") ? renderTableCell(item.channels.find(channel => channel.name.toLowerCase() === "unit 1 - input current"), "ma", item.rms * 1000) : '-'}</TableCell>
              <TableCell align="center">{item.channels.find(channel => channel.name.toLowerCase() === "unit 2 - input voltage") ? renderTableCell(item.channels.find(channel => channel.name.toLowerCase() === "unit 2 - input voltage"), "v", item.rms) : '-'}</TableCell>
              <TableCell align="center">{item.channels.find(channel => channel.name.toLowerCase() === "unit 2 - input current") ? renderTableCell(item.channels.find(channel => channel.name.toLowerCase() === "unit 2 - input current"), "ma", item.rms * 1000) : '-'}</TableCell>
              <TableCell align="center">{item.channels.find(channel => channel.name.toLowerCase() === "vpr voltage") ? renderTableCell(item.channels.find(channel => channel.name.toLowerCase() === "vpr voltage"), "v", item.rms) : '-'}</TableCell>
              <TableCell align="center">{item.channels.find(channel => channel.name.toLowerCase() === "vpr current") ? renderTableCell(item.channels.find(channel => channel.name.toLowerCase() === "vpr current"), "ma", item.rms * 1000) : '-'}</TableCell>
              <TableCell align="center">{`${item.humidity.toFixed(2)}%`}</TableCell>
              <TableCell align="center">{`${item.temperature.toFixed(2)}°C`}</TableCell>
              <TableCell align="center">{new Date(item.ts).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) || 'N/A'}</TableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component="div"
        count={totalRows}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        style={{ position: 'sticky', bottom: 0, background: 'white' }}
      />
    </TableContainer>
  );
};

export default DataTable;
