'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Chip,
  Divider,
  Grid,
  IconButton,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const IMAGE_URL = 'https://assets.kiloapps.io/user_43c07d10-0805-4ae4-843b-35c13e5f5d08/ef1f5642-3991-4512-a7e0-ed6d030a5f54/6045024e-7ade-4113-8de7-50b3b14fb83a.png';

const stats = [
  { value: '47', label: 'Counties' },
  { value: '8', label: 'Stages' },
  { value: '6', label: 'Roles' },
  { value: '100%', label: 'Digital' },
];

export default function HomePage() {
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Box sx={{ bgcolor: dark ? '#0b1f2e' : '#f5f7fa' }}>

      {/* NAVBAR */}
      <Box
        sx={{
          position: 'fixed',
          width: '100%',
          top: 0,
          zIndex: 100,
          backdropFilter: 'blur(10px)',
          bgcolor: scrolled ? 'rgba(0,0,0,0.6)' : 'transparent',
          transition: '0.3s',
        }}
      >
        <Container sx={{ display: 'flex', justifyContent: 'space-between', py: 2 }}>
          <Typography sx={{ color: 'white', fontWeight: 700 }}>SIP System</Typography>

          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Button component={Link} href="/login" sx={{ color: 'white' }}>Login</Button>
            <IconButton onClick={() => setDark(!dark)}>
              {dark ? <LightModeIcon sx={{ color: 'white' }} /> : <DarkModeIcon />}
            </IconButton>
          </Stack>
        </Container>
      </Box>

      {/* HERO */}
      <Box sx={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <Image src={IMAGE_URL} alt="bg" fill style={{ objectFit: 'cover' }} />

        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(0,0,0,0.85), rgba(63,168,224,0.3))' }} />

        <Container sx={{ position: 'relative', zIndex: 2 }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>

            <Chip label="Ministry of Education · Kenya" sx={{ mb: 3, color: 'white' }} />

            <Typography sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, fontWeight: 800, color: 'white' }}>
              School Improvement Plan
              <Box component="span" sx={{ color: '#3FA8E0', display: 'block' }}>
                Digital System
              </Box>
            </Typography>

            <Typography sx={{ color: 'rgba(255,255,255,0.7)', mt: 2, mb: 4 }}>
              A centralized platform for planning, approvals and monitoring.
            </Typography>

            <Stack direction="row" spacing={2}>
              <Button variant="contained" href="/login" endIcon={<ArrowForwardIcon />} sx={{ bgcolor: '#3FA8E0' }}>
                Get Started
              </Button>
              <Button variant="outlined" sx={{ color: 'white', borderColor: 'white' }}>
                Learn More
              </Button>
            </Stack>
          </motion.div>

          {/* STATS */}
          <Grid container spacing={2} sx={{ mt: 6 }}>
            {stats.map((s, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={i}>
                <motion.div whileHover={{ y: -5 }}>
                  <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.08)' }}>
                    <Typography sx={{ color: '#3FA8E0', fontWeight: 800 }}>{s.value}</Typography>
                    <Typography sx={{ color: 'white' }}>{s.label}</Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* DASHBOARD PREVIEW */}
      <Box sx={{ py: 10 }}>
        <Container>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 4 }}>
            System Preview
          </Typography>

          <Box
            sx={{
              height: 300,
              borderRadius: 4,
              bgcolor: 'rgba(0,0,0,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography color="white">Dashboard UI Preview</Typography>
          </Box>
        </Container>
      </Box>

      {/* FOOTER */}
      <Box sx={{ bgcolor: '#081823', py: 6 }}>
        <Container>
          <Typography color="white">© {new Date().getFullYear()} Ministry of Education Kenya</Typography>
        </Container>
      </Box>
    </Box>
  );
}
