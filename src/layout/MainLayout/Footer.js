import { Link as RouterLink } from 'react-router-dom';
import { Box, Divider, Link, Stack, Typography } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import InfoIcon from '@mui/icons-material/Info';
import CopyrightIcon from '@mui/icons-material/Copyright';

const Footer = () => (
  <Box
    sx={{
      mt: 'auto',
      p: 3,
      background: 'linear-gradient(to right, #1E3C72, #2A5298, #6B8DD6)',
      color: '#E0E0E0',
      display: 'flex',
      flexDirection: { xs: 'column', sm: 'row' },
      justifyContent: 'space-between',
      alignItems: 'center',
      textAlign: 'center',
      gap: 2,
    }}
  >
    {/* Copyright Box */}
    <Box
      sx={{
        bgcolor: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(10px)',
        px: 2,
        py: 1,
        borderRadius: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        color: '#fff',
      }}
    >
      <CopyrightIcon fontSize="small" />
      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
        {new Date().getFullYear()} All rights reserved
      </Typography>
    </Box>

    {/* Links Section (Right Side) */}
    <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" spacing={2}>
      {/* About Us Link */}
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <InfoIcon fontSize="small" sx={{ color: 'white' }} />
        <Link
          component={RouterLink}
          to="http://www.railbit.in"
          target="_blank"
          variant="caption"
          sx={{
            color: '#FFD700',
            fontWeight: 'bold',
            textDecoration: 'none',
            transition: '0.3s',
            '&:hover': { textDecoration: 'underline', color: 'white' },
          }}
        >
          About Us
        </Link>
      </Stack>

      {/* Divider Box */}
      <Box sx={{ width: { xs: '100%', sm: '1px' }, height: { xs: '1px', sm: '16px' }, bgcolor: 'rgba(255, 255, 255, 0.5)', my: { xs: 1, sm: 0 } }} />

      {/* Powered By (Static Text + Link) */}
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <BusinessIcon fontSize="small" sx={{ color: 'white' }} />
        <Typography variant="caption" sx={{ fontWeight: 'bold', color: 'white' }}>
          Powered by:
        </Typography>
        <Link
          component={RouterLink}
          to="http://www.railbit.in"
          target="_blank"
          variant="caption"
          sx={{
            color: '#FFD700',
            fontWeight: 'bold',
            textDecoration: 'underline',
            transition: '0.3s',
            '&:hover': { color: 'blue' },
          }}
        >
          Railbit Engineers Pvt. Ltd.
        </Link>
      </Stack>
    </Stack>
  </Box>
);

export default Footer;
