import { Box, Typography, Badge, IconButton, Popover, List, ListItem } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import useAuth from 'hooks/useAuth';
import { useNavigate } from 'react-router';
import { useState } from 'react';
import { styled } from '@mui/system';

const Search = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const userdata = JSON.parse(localStorage.getItem('user')) || {};
  const serviceToken = window.localStorage.getItem('serviceToken');
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      logout();
      navigate(`/login`, {
        state: { from: '' }
      });
    } catch (err) {
      console.error(err);
    }
  };

  if (!userdata || !serviceToken) {
    handleLogout();
  }

  const stations = userdata.station || [];
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  

  return (
    <Box
      sx={{
        width: '100%',
        ml: { xs: 0, md: 1 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '5px',
        maxWidth: '80%',
        margin: '1px',
      }}
    >
      {/* Division */}
      <Typography variant="h2" sx={{ color: '#0F029E', fontWeight: 'bold' }}>
        Division:
      </Typography>
      <Typography variant="h4" sx={{ color: '#4395E1', marginLeft: '10px' }}>
        {userdata.division?.toUpperCase()}
      </Typography>

      {/* Divider */}
      <Box sx={{ width: '2px', height: '40px', backgroundColor: '#ddd', marginX: '30px' }} />

      {/* Station */}
      <Typography variant="h2" sx={{ color: '#0F029E', fontWeight: 'bold' }}>
        Station:
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', marginLeft: '10px' }}>
        <Typography variant="h4" sx={{ color: '#4395E1' }}>
          {stations[0]?.toUpperCase()}
        </Typography>

        {stations.length > 1 && (
          <>
           <Badge
  badgeContent={stations.length}
  color="success"
  sx={{ marginLeft: -0.5, cursor: 'pointer' }}
  onClick={handleClick}
  componentsProps={{
    badge: {
      sx: {
        fontSize: '0.52rem',  // Smaller text
        height: 14,           // Smaller badge height
        minWidth: 14,         // Smaller badge width
        padding: '0',     // Adjust padding
      },
    },
  }}
>
  <IconButton>
    <InfoIcon sx={{ fontSize: 20 }} />
  </IconButton>
</Badge>


            <Popover
              open={open}
              anchorEl={anchorEl}
              onClose={handleClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <List>
                {stations.map((station, idx) => (
                  <ListItem key={idx}>{station.toUpperCase()}</ListItem>
                ))}
              </List>
            </Popover>
          </>
        )}
      </Box>
    </Box>
  );
};

export default Search;
