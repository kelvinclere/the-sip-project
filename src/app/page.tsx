'use client';
import React from 'react';
import Link from 'next/link';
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

      {/* Hero — fills the viewport */}
      <Box
        sx={{
          flex: 1,
          background: 'linear-gradient(150deg, #0d2a3f 0%, #1a5f8a 45%, #3FA8E0 100%)',
          display: 'flex',
          alignItems: 'center',
          pt: { xs: 10, md: 12 },
          pb: { xs: 8, md: 10 },
          position: 'relative',
          overflow: 'hidden',
          minHeight: 'calc(100vh - 120px)',
        }}
      >
        {/* Decorative circles */}
        <Box
          sx={{
            position: 'absolute',
            top: -120,
            right: -120,
            width: 500,
            height: 500,
            borderRadius: '50%',
            bgcolor: 'rgba(63,168,224,0.12)',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -80,
            left: -80,
            width: 360,
            height: 360,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.05)',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '30%',
            right: '8%',
            width: 200,
            height: 200,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.04)',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Chip
              icon={<SchoolIcon sx={{ fontSize: '16px !important', color: '#3FA8E0 !important' }} />}
              label="KPEEL Project · Ministry of Education, Kenya"
              sx={{
                bgcolor: 'rgba(63,168,224,0.12)',
                color: 'rgba(255,255,255,0.9)',
                border: '1px solid rgba(63,168,224,0.35)',
                fontWeight: 600,
                fontSize: '0.8rem',
                px: 1,
              }}
            />
          </Box>

          {/* Headline */}
          <Typography
            variant="h1"
            align="center"
            sx={{
              color: 'white',
              fontSize: { xs: '2.2rem', sm: '3rem', md: '4rem' },
              fontWeight: 800,
              lineHeight: 1.15,
              mb: 2.5,
              maxWidth: 820,
              mx: 'auto',
              letterSpacing: '-0.5px',
            }}
          >
            School Improvement Plan
            <Box
              component="span"
              sx={{
                display: 'block',
                color: '#3FA8E0',
                WebkitTextStroke: { md: '1px rgba(255,255,255,0.3)' },
              }}
            >
              Digital System
            </Box>
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="h6"
            align="center"
            sx={{
              color: 'rgba(255,255,255,0.72)',
              maxWidth: 620,
              mx: 'auto',
              mb: 5,
              lineHeight: 1.75,
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.15rem' },
            }}
          >
            A standardized digital platform for SIP submission, multi-level approval,
            fund authorization, and real-time monitoring across all public primary schools.
          </Typography>

          {/* CTA buttons */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ justifyContent: 'center', mb: 8 }}
          >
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
                py: 1.6,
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
                borderColor: 'rgba(255,255,255,0.45)',
                color: 'white',
                '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.08)' },
                fontWeight: 600,
                px: 4,
                py: 1.6,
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
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: 2,
              maxWidth: 680,
              mx: 'auto',
            }}
          >
            {stats.map((stat) => (
              <Box
                key={stat.label}
                sx={{
                  textAlign: 'center',
                  bgcolor: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 3,
                  py: 2,
                  px: 1,
                }}
              >
                <Typography
                  variant="h4"
                  sx={{ color: '#3FA8E0', fontWeight: 800, lineHeight: 1.1, mb: 0.5 }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', lineHeight: 1.3 }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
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
