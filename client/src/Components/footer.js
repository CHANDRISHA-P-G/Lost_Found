import React from 'react';
import { Stack, Link } from '@mui/material';

const Footer = () => {
  return (
    <Stack width="100%" sx={{ pt: '40px', pb: '20px', backgroundColor: '#357ABD' }}>
      <Link
        href="https://github.com/CHANDRISHA-P-G/Lost_Found.git"
        target="_blank"
        sx={{
          fontSize: '12px',
          color: 'white',
          margin: 'auto',
          opacity: 0.5,
          textDecoration: 'none',
        }}
      >
        GitHub
      </Link>
    </Stack>
  );
};

export default Footer;
