import React, { useState } from "react";
import { Stack, Typography, Button } from '@mui/material';
import Chatbox from "./Chatbox";

const Home = () => {
  const isLoggedIn = JSON.parse(window.localStorage.getItem('user'));
  const [chatOpen, setChatOpen] = useState(false);

  const openChat = () => {
    if (isLoggedIn) {
      setChatOpen(true);
    } else {
      window.location.href = "/log-in";
    }
  };

  return (
    <Stack width="100%" gap="100px" alignItems="center" pt="100px">

      {/* Hero Section */}
      <Stack width="100%" alignItems="center" position="relative" justifyContent="flex-end" height={{ xs: 'auto', md: '450px' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} alignItems="flex-end" gap={10} maxWidth="1440px" py="20px">
          <Stack width="100%" gap={3} px={{ xs: '40px', md: '0' }} pl={{ md: '40px' }}>
            <Typography variant="h1" fontWeight="bold" color="#357ABD" fontSize="4rem">
              Find your Item!
            </Typography>
            <img src="https://i.ibb.co/P1NQV2n/vector1.png" width="60%" alt="Hero illustration"/>
            <Typography variant="subtitle1" color="#194067">
              We know how hard it is to lose your item, that's why we want to help you!
            </Typography>

            {/* Get Started Button */}
            <Button
              onClick={openChat}
              variant="contained"
              color="primary"
              sx={{
                mt: 2,
                width: { xs: '200px', md: 'auto' },
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 'regular',
              }}
            >
              Get Started
            </Button>
          </Stack>
        </Stack>
      </Stack>

      {/* About Section */}
      <Stack direction="row" width="100%" justifyContent="center" sx={{ backgroundColor: '#357ABD' }} height={{ xs: 'auto', md: '650px' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} height="100%" width="100%" maxWidth="1440px" justifyContent="space-between" gap="30px">
          <Stack pl="40px" py={{ xs: '20px', md: '0px' }} width={{ sx: '100%', md: '55%' }} sx={{ alignSelf: 'center', justifySelf: 'end', maxWidth: '600px', gap: '30px' }}>
            <Typography color="#FEF0E9" variant="h2">About Us</Typography>
            <Typography color="#FEF0E9">
              We want to be a platform through which our users can find important items.
              <br/>
              Users can publish lost items or report found ones to help reconnect items with owners.
            </Typography>
          </Stack>

          <Stack justifyContent="center" width={{ xs: '100%', md: '55%' }} height={{ xs: '400px', md: '100%' }}
            sx={{
              clipPath: { xs: 'none', md: 'circle(62.9% at 60% 50%)' },
              overflow: 'hidden',
              backgroundImage: 'url(https://www.yourzbs.com/wp-content/uploads/2019/06/The-Emotional-Side-Of-Returning-Lost-Objects.jpg)',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
          />
        </Stack>
      </Stack>

      {/* Floating Chatbot Button */}
      <Button
        onClick={openChat}
        variant="contained"
        color="primary"
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          borderRadius: "50%",
          width: 60,
          height: 60,
          minWidth: 0,
          fontSize: "1.5rem",
        }}
      >
        💬
      </Button>

      {/* Chatbox Side Panel */}
      <Chatbox open={chatOpen} onClose={() => setChatOpen(false)} />

    </Stack>
  );
};

export default Home;
