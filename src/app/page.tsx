'use client';
import React from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
  Avatar,
  Divider,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpeedIcon from '@mui/icons-material/Speed';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import SecurityIcon from '@mui/icons-material/Security';
import GroupsIcon from '@mui/icons-material/Groups';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Header from '@/components/Header';

const features = [
  {
    icon: <AccountTreeIcon fontSize="large" />,
    title: 'Standardized Workflow',
    description:
      'A clear, uniform digital process for SIP submission and approval across all public primary schools in Kenya.',
    color: '#1a3a5c',
  },
  {
    icon: <VerifiedIcon fontSize="large" />,
    title: 'Proper Authorization',
    description:
      'Every fund utilization is formally authorized through multi-level approval before any disbursement.',
    color: '#2e7d32',
  },
  {
    icon: <SpeedIcon fontSize="large" />,
    title: 'Reduced Processing Time',
    description:
      'Significantly cut approval processing time through digital automation and real-time notifications.',
    color: '#c8a84b',
  },
  {
    icon: <MonitorHeartIcon fontSize="large" />,
    title: 'Real-time Monitoring',
    description:
      'Live dashboards for monitoring SIP approvals, fund disbursement, and implementation progress.',
    color: '#0288d1',
  },
  {
    icon: <SecurityIcon fontSize="large" />,
    title: 'Accountability & Transparency',
    description:
      'Complete audit trails and role-based access controls strengthen accountability in public education resources.',
    color: '#d32f2f',
  },
  {
    icon: <GroupsIcon fontSize="large" />,
    title: 'Multi-level Collaboration',
    description:
      'Schools, SCDEs, CDEs, PCU/HQ and administrators collaborate seamlessly within a single platform.',
    color: '#7b1fa2',
  },
];

const roles = [
  { label: 'School (HoI)', desc: 'Prepare, submit & implement SIPs', color: '#1a3a5c' },
  { label: 'Board of Management', desc: 'Review and ratify SIP drafts', color: '#2e5f8a' },
  { label: 'SCDE', desc: 'Review & approve sub-county SIPs', color: '#2e7d32' },
  { label: 'CDE', desc: 'Validate county-level SIP approvals', color: '#c8a84b' },
  { label: 'PCU / HQ', desc: 'Authorize and disburse funds', color: '#0288d1' },
  { label: 'System Admin', desc: 'Manage access, roles & system health', color: '#d32f2f' },
];

const workflowSteps = [
  { step: '01', actor: 'School (HoI)', action: 'Prepare & Submit SIP', icon: '📝' },
  { step: '02', actor: 'SCDE', action: 'Review → Approve / Return', icon: '🔎' },
  { step: '03', actor: 'CDE', action: 'Validate → Forward / Reject', icon: '✅' },
  { step: '04', actor: 'PCU / HQ', action: 'Authorize Fund Release', icon: '💰' },
  { step: '05', actor: 'School (HoI)', action: 'Implement & Report', icon: '📈' },
];

const stats = [
  { value: '47', label: 'Counties Covered' },
  { value: '8', label: 'Workflow Stages' },
  { value: '6', label: 'Key Stakeholders' },
  { value: '100%', label: 'Digital Process' },
];

export default function HomePage() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Header />

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0d1f33 0%, #1a3a5c 50%, #2e5f8a 100%)',
          pt: { xs: 14, md: 18 },
          pb: { xs: 10, md: 14 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: '50%',
            bgcolor: 'rgba(200,168,75,0.08)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -60,
            left: -60,
            width: 300,
            height: 300,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.04)',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Chip
              label="KPEEL Project – Ministry of Education, Kenya"
              sx={{
                bgcolor: 'rgba(200,168,75,0.15)',
                color: 'secondary.light',
                border: '1px solid rgba(200,168,75,0.3)',
                fontWeight: 600,
                fontSize: '0.8rem',
              }}
            />
          </Box>

          <Typography
            variant="h1"
            align="center"
            sx={{
              color: 'white',
              fontSize: { xs: '2rem', sm: '2.8rem', md: '3.8rem' },
              fontWeight: 800,
              lineHeight: 1.2,
              mb: 3,
              maxWidth: 800,
              mx: 'auto',
            }}
          >
            School Improvement Plan
            <Box component="span" sx={{ color: 'secondary.light', display: 'block' }}>
              Digital Workflow System
            </Box>
          </Typography>

          <Typography
            variant="h6"
            align="center"
            sx={{
              color: 'rgba(255,255,255,0.75)',
              maxWidth: 640,
              mx: 'auto',
              mb: 5,
              lineHeight: 1.7,
              fontWeight: 400,
              fontSize: { xs: '1rem', md: '1.15rem' },
            }}
          >
            A standardized digital platform to streamline SIP submission, multi-level
            approval, fund authorization, and real-time monitoring across all public primary schools.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
            <Button
              component={Link}
              href="/login"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: 'secondary.main',
                '&:hover': { bgcolor: 'secondary.dark' },
                fontWeight: 700,
                px: 4,
                py: 1.5,
                fontSize: '1rem',
              }}
            >
              Get Started
            </Button>
            <Button
              component={Link}
              href="/about"
              variant="outlined"
              size="large"
              sx={{
                borderColor: 'rgba(255,255,255,0.5)',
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

          {/* Stats row */}
          <Box
            sx={{
              mt: 8,
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: 3,
            }}
          >
            {stats.map((stat) => (
              <Box key={stat.label} sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h3"
                  sx={{ color: 'secondary.light', fontWeight: 800, mb: 0.5, fontSize: { xs: '2rem', md: '2.5rem' } }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)' }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ textAlign: 'center', mb: 7 }}>
          <Chip
            label="Core Features"
            sx={{ bgcolor: 'primary.main', color: 'white', mb: 2, fontWeight: 600 }}
          />
          <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 2 }}>
            Why the Digital SIP System?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', lineHeight: 1.7 }}>
            The system addresses critical gaps in the traditional paper-based SIP approval process,
            delivering efficiency, transparency, and accountability.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {features.map((feature) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={feature.title}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 28px rgba(0,0,0,0.12)' },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Avatar
                    sx={{ bgcolor: `${feature.color}18`, width: 56, height: 56, mb: 2 }}
                  >
                    <Box sx={{ color: feature.color }}>{feature.icon}</Box>
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Workflow Section */}
      <Box sx={{ bgcolor: 'primary.main', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography variant="h3" sx={{ fontWeight: 700, color: 'white', mb: 2 }}>
              The Approval Workflow
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', maxWidth: 560, mx: 'auto' }}>
              A clearly defined multi-stage process ensuring every SIP is reviewed, approved, and funded with full accountability.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, alignItems: 'stretch' }}>
            {workflowSteps.map((step, index) => (
              <React.Fragment key={step.step}>
                <Box
                  sx={{
                    flex: 1,
                    bgcolor: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 3,
                    p: 3,
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <Typography variant="h2" sx={{ fontSize: '2rem' }}>{step.icon}</Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: 'secondary.light', fontWeight: 700, letterSpacing: 2 }}
                  >
                    STEP {step.step}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>
                    {step.actor}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'white', fontWeight: 600, lineHeight: 1.4 }}>
                    {step.action}
                  </Typography>
                </Box>
                {index < workflowSteps.length - 1 && (
                  <Box
                    sx={{
                      display: { xs: 'none', md: 'flex' },
                      alignItems: 'center',
                      color: 'secondary.light',
                    }}
                  >
                    <ArrowForwardIcon />
                  </Box>
                )}
              </React.Fragment>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Roles Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ textAlign: 'center', mb: 7 }}>
          <Chip
            label="System Roles"
            sx={{ bgcolor: 'secondary.main', color: 'white', mb: 2, fontWeight: 600 }}
          />
          <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 2 }}>
            Role-Based Access
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto' }}>
            Six key stakeholders collaborate within the digital system, each with dedicated dashboards and defined permissions.
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
          {roles.map((role) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={role.label}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  bgcolor: 'white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  transition: 'all 0.2s',
                  '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.1)', transform: 'translateY(-2px)' },
                }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 44,
                    bgcolor: role.color,
                    borderRadius: 1,
                    flexShrink: 0,
                  }}
                />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {role.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {role.desc}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #c8a84b 0%, #a07a2a 100%)',
          py: { xs: 8, md: 10 },
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <SchoolIcon sx={{ fontSize: 56, color: 'white', mb: 2 }} />
          <Typography variant="h3" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
            Ready to Get Started?
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', mb: 4, lineHeight: 1.7 }}>
            Log in to access your role-based dashboard and start managing School Improvement Plans digitally.
          </Typography>
          <Button
            component={Link}
            href="/login"
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              bgcolor: 'primary.main',
              '&:hover': { bgcolor: 'primary.dark' },
              fontWeight: 700,
              px: 5,
              py: 1.5,
              fontSize: '1.05rem',
            }}
          >
            Login to Your Dashboard
          </Button>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'primary.dark', py: 5 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: 'secondary.main',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SchoolIcon sx={{ color: 'white', fontSize: 20 }} />
                </Box>
                <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700 }}>
                  SIP Digital System
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>
                A KPEEL Project Implementation Unit initiative under the Ministry of Education, Kenya.
              </Typography>
            </Grid>

            <Grid size={{ xs: 6, md: 2 }}>
              <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 600, mb: 2 }}>
                Navigation
              </Typography>
              {['Home', 'About', 'Login'].map((item) => (
                <Typography
                  key={item}
                  component={Link}
                  href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                  variant="body2"
                  sx={{
                    display: 'block',
                    color: 'rgba(255,255,255,0.55)',
                    mb: 1,
                    '&:hover': { color: 'secondary.light' },
                    transition: 'color 0.2s',
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Grid>

            <Grid size={{ xs: 6, md: 3 }}>
              <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 600, mb: 2 }}>
                System Features
              </Typography>
              {['SIP Submission', 'Multi-level Approval', 'Fund Disbursement', 'Audit Trail', 'Real-time Monitoring'].map((item) => (
                <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.75 }}>
                  <CheckCircleIcon sx={{ fontSize: 14, color: 'secondary.light' }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)' }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
              <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 600, mb: 2 }}>
                Compliance
              </Typography>
              {[
                'Ministry of Education Policies',
                'Public Finance Management Act',
                'Financial Regulations',
                'Audit & Accountability Standards',
              ].map((item) => (
                <Typography key={item} variant="body2" sx={{ color: 'rgba(255,255,255,0.55)', mb: 0.75 }}>
                  • {item}
                </Typography>
              ))}
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 1 }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
              &copy; {new Date().getFullYear()} Ministry of Education, Kenya. All rights reserved.
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
              Unauthorized use is subject to disciplinary and legal action.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
