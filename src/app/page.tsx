'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Chip,
  Divider,
  Grid,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Header from '@/components/Header';

const stats = [
  { value: '47', label: 'Counties Covered' },
  { value: '8', label: 'Workflow Stages' },
  { value: '6', label: 'Key Roles' },
  { value: '100%', label: 'Digital Process' },
];

export default function HomePage() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      {/* Hero */}
      <Box
        sx={{
          flex: 1,
          background: 'linear-gradient(150deg, #0d2a3f 0%, #1a5f8a 55%, #3FA8E0 100%)',
          display: 'flex',
          alignItems: 'center',
          pt: { xs: 12, md: 10 },
          pb: { xs: 8, md: 0 },
          position: 'relative',
          overflow: 'hidden',
          minHeight: 'calc(100vh - 72px)',
        }}
      >
        {/* Subtle background glow */}
        <Box
          sx={{
            position: 'absolute',
            top: -160,
            right: -160,
            width: 560,
            height: 560,
            borderRadius: '50%',
            bgcolor: 'rgba(63,168,224,0.1)',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -100,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.04)',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, height: '100%' }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'flex-start', md: 'center' },
              gap: { xs: 6, md: 6 },
              minHeight: { md: 'calc(100vh - 72px)' },
              py: { md: 6 },
            }}
          >
            {/* ── LEFT: text content ── */}
            <Box
              sx={{
                flex: '0 0 auto',
                width: { xs: '100%', md: '52%' },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              {/* Badge */}
              <Chip
                icon={<SchoolIcon sx={{ fontSize: '15px !important', color: '#3FA8E0 !important' }} />}
                label="KPEEL Project · Ministry of Education, Kenya"
                sx={{
                  bgcolor: 'rgba(63,168,224,0.12)',
                  color: 'rgba(255,255,255,0.88)',
                  border: '1px solid rgba(63,168,224,0.32)',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  mb: 3,
                  px: 0.5,
                }}
              />

              {/* Headline */}
              <Typography
                variant="h1"
                sx={{
                  color: 'white',
                  fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.6rem' },
                  fontWeight: 800,
                  lineHeight: 1.12,
                  mb: 2.5,
                  letterSpacing: '-0.5px',
                  textAlign: 'left',
                }}
              >
                School Improvement
                <Box component="br" />
                Plan
                <Box
                  component="span"
                  sx={{
                    display: 'block',
                    color: '#3FA8E0',
                  }}
                >
                  Digital System
                </Box>
              </Typography>

              {/* Subtitle */}
              <Typography
                variant="body1"
                sx={{
                  color: 'rgba(255,255,255,0.72)',
                  mb: 4,
                  lineHeight: 1.8,
                  fontWeight: 400,
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  textAlign: 'left',
                  maxWidth: 500,
                }}
              >
                A standardized digital platform for SIP submission, multi-level
                approval, fund authorization, and real-time monitoring across all
                public primary schools.
              </Typography>

              {/* CTA buttons */}
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 5 }}>
                <Button
                  component={Link}
                  href="/login"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: '#3FA8E0',
                    color: 'white',
                    '&:hover': { bgcolor: '#72bfe8' },
                    fontWeight: 700,
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    boxShadow: '0 4px 20px rgba(63,168,224,0.45)',
                  }}
                >
                  Login to Dashboard
                </Button>
                <Button
                  component={Link}
                  href="/about"
                  variant="outlined"
                  size="large"
                  startIcon={<InfoOutlinedIcon />}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.4)',
                    color: 'white',
                    '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.08)' },
                    fontWeight: 600,
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                  }}
                >
                  Learn More
                </Button>
              </Stack>

              {/* Stats strip — left-aligned, matching content width */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 1.5,
                  width: '100%',
                  maxWidth: 480,
                }}
              >
                {stats.map((stat) => (
                  <Box
                    key={stat.label}
                    sx={{
                      textAlign: 'left',
                      bgcolor: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.11)',
                      borderRadius: 2,
                      py: 1.75,
                      px: 1.5,
                    }}
                  >
                    <Typography
                      variant="h5"
                      sx={{ color: '#3FA8E0', fontWeight: 800, lineHeight: 1, mb: 0.5 }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: 'rgba(255,255,255,0.55)', display: 'block', lineHeight: 1.3, fontSize: '0.68rem' }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ── RIGHT: image ── */}
            <Box
              sx={{
                flex: 1,
                display: { xs: 'none', md: 'flex' },
                alignItems: 'flex-end',
                justifyContent: 'flex-end',
                alignSelf: 'stretch',
                position: 'relative',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  minHeight: 480,
                  borderRadius: '24px 24px 0 0',
                  overflow: 'hidden',
                  boxShadow: '-12px 0 48px rgba(0,0,0,0.35)',
                }}
              >
                <Image
                  src="https://assets.kiloapps.io/user_43c07d10-0805-4ae4-843b-35c13e5f5d08/ef1f5642-3991-4512-a7e0-ed6d030a5f54/6045024e-7ade-4113-8de7-50b3b14fb83a.png"
                  alt="Kenyan school students using a tablet in the classroom"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                  priority
                />
                {/* Gradient fade on left edge so it blends into the background */}
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to right, #1a5f8a 0%, transparent 30%)',
                    pointerEvents: 'none',
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: '#0d2a3f', py: 5 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} sx={{ mb: 4 }}>
            {/* Brand */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: '#3FA8E0',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SchoolIcon sx={{ color: 'white', fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.2 }}>
                    SIP Digital System
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                    Ministry of Education, Kenya
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, maxWidth: 280 }}>
                A KPEEL Project Implementation Unit initiative streamlining School Improvement Plan approvals and fund disbursements.
              </Typography>
            </Grid>

            {/* Navigation */}
            <Grid size={{ xs: 6, md: 2 }}>
              <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
                Navigation
              </Typography>
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Login', href: '/login' },
              ].map((item) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  variant="body2"
                  sx={{
                    display: 'block',
                    color: 'rgba(255,255,255,0.5)',
                    mb: 1,
                    transition: 'color 0.2s',
                    '&:hover': { color: '#3FA8E0' },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Grid>

            {/* Features */}
            <Grid size={{ xs: 6, md: 3 }}>
              <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
                System Features
              </Typography>
              {[
                'SIP Submission',
                'Multi-level Approval',
                'Fund Disbursement',
                'Audit Trail',
                'Real-time Monitoring',
              ].map((item) => (
                <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.9 }}>
                  <CheckCircleIcon sx={{ fontSize: 13, color: '#3FA8E0' }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Grid>

            {/* Compliance */}
            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
                Compliance
              </Typography>
              {[
                'Ministry of Education Policies',
                'Public Finance Management Act',
                'Financial Regulations',
                'Audit & Accountability Standards',
              ].map((item) => (
                <Typography key={item} variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 0.9 }}>
                  · {item}
                </Typography>
              ))}
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />

          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { sm: 'center' },
              gap: 1,
            }}
          >
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)' }}>
              &copy; {new Date().getFullYear()} Ministry of Education, Kenya. All rights reserved.
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)' }}>
              Unauthorized use is subject to disciplinary and legal action.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
