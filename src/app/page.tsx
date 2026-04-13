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

const IMAGE_URL =
  'https://assets.kiloapps.io/user_43c07d10-0805-4ae4-843b-35c13e5f5d08/ef1f5642-3991-4512-a7e0-ed6d030a5f54/6045024e-7ade-4113-8de7-50b3b14fb83a.png';

export default function HomePage() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      {/* ── Hero ── full-viewport with background image + colour gradient overlay */}
      <Box
        sx={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          minHeight: 'calc(100vh - 72px)',
          overflow: 'hidden',
          pt: { xs: 12, md: 0 },
          pb: { xs: 8, md: 0 },
        }}
      >
        {/* Background photo */}
        <Image
          src={IMAGE_URL}
          alt="Kenyan school students using a tablet in the classroom"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          priority
        />

        {/* Colour gradient overlay — brand colours at ~75% opacity so image shows through */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(105deg, rgba(13,42,63,0.92) 0%, rgba(26,95,138,0.82) 45%, rgba(63,168,224,0.60) 100%)',
            zIndex: 1,
          }}
        />

        {/* Extra bottom darkening for contrast near stats */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '35%',
            background: 'linear-gradient(to top, rgba(13,42,63,0.65) 0%, transparent 100%)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* Content */}
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              maxWidth: 760,
              mx: 'auto',
              py: { xs: 4, md: 10 },
            }}
          >
            {/* Badge */}
            <Chip
              icon={<SchoolIcon sx={{ fontSize: '15px !important', color: '#3FA8E0 !important' }} />}
              label="KPEEL Project · Ministry of Education, Kenya"
              sx={{
                bgcolor: 'rgba(63,168,224,0.15)',
                color: 'rgba(255,255,255,0.92)',
                border: '1px solid rgba(63,168,224,0.4)',
                fontWeight: 600,
                fontSize: '0.78rem',
                mb: 3,
                px: 0.5,
                backdropFilter: 'blur(4px)',
              }}
            />

            {/* Headline */}
            <Typography
              variant="h1"
              sx={{
                color: 'white',
                fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem' },
                fontWeight: 800,
                lineHeight: 1.1,
                mb: 2.5,
                letterSpacing: '-0.5px',
                textAlign: 'center',
                textShadow: '0 2px 16px rgba(0,0,0,0.4)',
              }}
            >
              School Improvement Plan
              <Box
                component="span"
                sx={{
                  display: 'block',
                  color: '#3FA8E0',
                  textShadow: '0 2px 20px rgba(63,168,224,0.5)',
                }}
              >
                Digital System
              </Box>
            </Typography>

            {/* Subtitle */}
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255,255,255,0.82)',
                mb: 4,
                lineHeight: 1.8,
                fontWeight: 400,
                fontSize: { xs: '1rem', md: '1.1rem' },
                textAlign: 'center',
                maxWidth: 580,
                textShadow: '0 1px 8px rgba(0,0,0,0.3)',
              }}
            >
              A standardized digital platform for SIP submission, multi-level approval,
              fund authorization, and real-time monitoring across all public primary schools.
            </Typography>

            {/* CTA buttons */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 6, justifyContent: 'center' }}>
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
                  boxShadow: '0 4px 24px rgba(63,168,224,0.55)',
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
                  borderColor: 'rgba(255,255,255,0.5)',
                  color: 'white',
                  backdropFilter: 'blur(4px)',
                  bgcolor: 'rgba(255,255,255,0.06)',
                  '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.12)' },
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                }}
              >
                Learn More
              </Button>
            </Stack>

            {/* Stats strip */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
                gap: 1.5,
                width: '100%',
                maxWidth: 520,
              }}
            >
              {stats.map((stat) => (
                <Box
                  key={stat.label}
                  sx={{
                  textAlign: 'center',
                  bgcolor: 'rgba(13,42,63,0.55)',
                    border: '1px solid rgba(63,168,224,0.22)',
                    borderRadius: 2,
                    py: 1.75,
                    px: 1.75,
                    backdropFilter: 'blur(8px)',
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
                    sx={{
                      color: 'rgba(255,255,255,0.65)',
                      display: 'block',
                      lineHeight: 1.3,
                      fontSize: '0.68rem',
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ── Footer ── */}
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
                A KPEEL Project Implementation Unit initiative streamlining School Improvement
                Plan approvals and fund disbursements.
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
