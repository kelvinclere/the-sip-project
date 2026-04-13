'use client';
import React from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SchoolIcon from '@mui/icons-material/School';
import PeopleIcon from '@mui/icons-material/People';
import GavelIcon from '@mui/icons-material/Gavel';
import MapIcon from '@mui/icons-material/Map';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import Header from '@/components/Header';

const roles = [
  {
    icon: <SchoolIcon />,
    title: 'Head of Institution (HoI)',
    color: '#1a3a5c',
    responsibilities: [
      'Prepare the School Improvement Plan in the digital system',
      'Ensure accuracy and completeness of submitted information',
      'Upload all required supporting documents',
      'Submit the SIP for approval',
      'Implement approved activities',
      'Submit implementation and financial reports',
    ],
  },
  {
    icon: <PeopleIcon />,
    title: 'Board of Management (BOM)',
    color: '#2e5f8a',
    responsibilities: [
      'Review the SIP prepared by the school',
      'Ensure proposed activities align with school priorities',
      'Ratify the SIP draft',
      'Provide supporting approval documentation',
    ],
  },
  {
    icon: <MapIcon />,
    title: 'Sub-County Director (SCDE)',
    color: '#2e7d32',
    responsibilities: [
      'Review SIPs submitted by schools',
      'Verify compliance with Ministry policies and guidelines',
      'Assess appropriateness of proposed activities and budgets',
      'Approve, reject and return SIPs for revision',
    ],
  },
  {
    icon: <GavelIcon />,
    title: 'County Director (CDE)',
    color: '#c8a84b',
    responsibilities: [
      'Review SIPs approved by SCDE',
      'Validate the approval process',
      'Confirm compliance with school priorities',
      'Validate or reject SIP approvals',
    ],
  },
  {
    icon: <AccountBalanceIcon />,
    title: 'PCU / HQ (KPEEL & SEEQIP)',
    color: '#0288d1',
    responsibilities: [
      'Review validated SIP approvals',
      'Authorize release of funds',
      'Ensure funds are disbursed to school accounts',
      'Audit and verify fund utilization reports',
    ],
  },
  {
    icon: <AdminPanelSettingsIcon />,
    title: 'System Administrator',
    color: '#d32f2f',
    responsibilities: [
      'Manage user access and roles',
      'Maintain system functionality',
      'Ensure data integrity and system security',
      'Provide technical support',
    ],
  },
];

const workflowSteps = [
  {
    label: 'SIP Preparation & Submission',
    description:
      'The Head of Institution prepares the School Improvement Plan using the digital system, uploads supporting documents, and submits it for approval.',
    actor: 'Head of Institution',
  },
  {
    label: 'Review & Approval by SCDE',
    description:
      'The Sub-County Director reviews the SIP for compliance with Ministry policies, assesses the budget, and either approves, rejects, or returns it for revision.',
    actor: 'Sub-County Director',
  },
  {
    label: 'Validation by County Director',
    description:
      'The County Director validates the SCDE approval, confirms compliance with school priorities, and either forwards or rejects the SIP.',
    actor: 'County Director (CDE)',
  },
  {
    label: 'Authorization & Fund Disbursement',
    description:
      'The PCU/HQ reviews validated SIPs, authorizes fund release, and ensures funds are disbursed to the respective school accounts.',
    actor: 'Project Coordination Unit (PCU)',
  },
  {
    label: 'Implementation & Reporting',
    description:
      'The school implements approved activities and submits detailed implementation and financial reports back into the system.',
    actor: 'Head of Institution / School',
  },
];

const sipStatuses = [
  { status: 'Draft', color: '#757575', desc: 'HoI is preparing the SIP – not yet submitted' },
  { status: 'Submitted', color: '#1976d2', desc: 'SIP submitted by school, pending SCDE review' },
  { status: 'SCDE Approved', color: '#388e3c', desc: 'Approved by Sub-County Director' },
  { status: 'CDE Validated', color: '#f57c00', desc: 'Validated by County Director' },
  { status: 'Authorized', color: '#7b1fa2', desc: 'Fund release authorized by PCU/HQ' },
  { status: 'Funds Disbursed', color: '#00796b', desc: 'Funds transferred to school account' },
  { status: 'Implementation Ongoing', color: '#1565c0', desc: 'School implementing approved activities' },
  { status: 'Completed', color: '#2e7d32', desc: 'All activities completed and reported' },
];

export default function AboutPage() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Header />

      {/* Hero */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0d1f33 0%, #1a3a5c 100%)',
          pt: { xs: 14, md: 18 },
          pb: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Chip
            label="About the System"
            sx={{ bgcolor: 'rgba(200,168,75,0.2)', color: 'secondary.light', border: '1px solid rgba(200,168,75,0.3)', mb: 3, fontWeight: 600 }}
          />
          <Typography
            variant="h2"
            sx={{ color: 'white', fontWeight: 800, mb: 3, fontSize: { xs: '2rem', md: '2.8rem' } }}
          >
            About the Digital SIP System
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, maxWidth: 640, mx: 'auto' }}>
            The Digital SIP System is a KPEEL Project initiative under the Ministry of Education, Kenya.
            It standardizes the School Improvement Plan submission, approval, and fund disbursement process
            across all public primary schools, ensuring transparency, accountability, and efficiency.
          </Typography>
        </Container>
      </Box>

      {/* Purpose Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={6} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Chip label="Our Mission" sx={{ bgcolor: 'primary.main', color: 'white', mb: 2, fontWeight: 600 }} />
            <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 3, fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
              Transforming SIP Management in Kenya
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>
              Traditional paper-based SIP processes are slow, inconsistent, and difficult to monitor. The Digital SIP System
              replaces this with a streamlined, transparent, and fully auditable digital workflow.
            </Typography>
            <List disablePadding>
              {[
                'Standardized submission process across all schools',
                'Multi-level digital approval chain',
                'Real-time fund disbursement tracking',
                'Complete audit trail for accountability',
                'Role-based access for each stakeholder',
                'Automated notifications and alerts',
              ].map((item) => (
                <ListItem key={item} disablePadding sx={{ mb: 1 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText primary={item} slotProps={{ primary: { style: { color: '#555', fontSize: '0.95rem' } } }} />
                </ListItem>
              ))}
            </List>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                bgcolor: 'primary.main',
                borderRadius: 4,
                p: 4,
                color: 'white',
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: 'secondary.light' }}>
                Scope of Application
              </Typography>
              {[
                { label: 'Coverage', value: '47 Counties' },
                { label: 'Workflow Stages', value: '8 Stages' },
                { label: 'Stakeholder Roles', value: '6 Roles' },
                { label: 'Monitoring', value: 'Real-time' },
                { label: 'Process', value: '100% Digital' },
                { label: 'Compliance', value: 'PFM Act Aligned' },
              ].map((item) => (
                <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>{item.label}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'secondary.light' }}>{item.value}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Roles Section */}
      <Box sx={{ bgcolor: '#f8fafc', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Chip label="Stakeholders" sx={{ bgcolor: 'secondary.main', color: 'white', mb: 2, fontWeight: 600 }} />
            <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 2 }}>
              Roles & Responsibilities
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto' }}>
              Six key actors collaborate within the digital system to ensure efficient SIP processing and fund utilization.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {roles.map((role) => (
              <Grid size={{ xs: 12, md: 6 }} key={role.title}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Avatar sx={{ bgcolor: role.color, width: 44, height: 44 }}>
                        {role.icon}
                      </Avatar>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {role.title}
                      </Typography>
                    </Box>
                    <List disablePadding>
                      {role.responsibilities.map((resp) => (
                        <ListItem key={resp} disablePadding sx={{ mb: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 28 }}>
                            <CheckCircleIcon sx={{ color: role.color, fontSize: 16 }} />
                          </ListItemIcon>
                          <ListItemText primary={resp} slotProps={{ primary: { style: { fontSize: '0.85rem', color: '#555' } } }} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Workflow Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ textAlign: 'center', mb: 7 }}>
          <Chip label="Process Flow" sx={{ bgcolor: 'primary.main', color: 'white', mb: 2, fontWeight: 600 }} />
          <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 2 }}>
            The Approval Workflow
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto' }}>
            A clearly defined multi-stage process ensuring every SIP is reviewed, approved, and funded with full accountability.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stepper orientation="vertical">
              {workflowSteps.map((step, index) => (
                <Step key={step.label} active>
                  <StepLabel>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'primary.main' }}>
                      {step.label}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'secondary.main', fontWeight: 600 }}>
                      {step.actor}
                    </Typography>
                  </StepLabel>
                  <StepContent>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
                      {step.description}
                    </Typography>
                    {index < workflowSteps.length - 1 && <Box sx={{ mb: 1 }} />}
                  </StepContent>
                </Step>
              ))}
            </Stepper>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Card>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, color: 'primary.main' }}>
                  SIP Status Tracking
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Every SIP moves through 8 clearly defined stages:
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {sipStatuses.map((s) => (
                    <Box key={s.status} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Chip
                        label={s.status}
                        size="small"
                        sx={{ bgcolor: `${s.color}18`, color: s.color, fontWeight: 600, fontSize: '0.72rem', minWidth: 130 }}
                      />
                      <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.4 }}>
                        {s.desc}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>

            <Card sx={{ mt: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
                  Rejection Loop
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  At any stage, a SIP can be rejected with documented reasons. The school revises and resubmits,
                  restarting the approval process. All exceptions are logged in the audit trail.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Controls Section */}
      <Box sx={{ bgcolor: 'primary.main', py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h3" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
              System Controls & Safeguards
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', maxWidth: 560, mx: 'auto' }}>
              Built-in controls protect public funds, ensure process integrity, and maintain accountability at every stage.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {[
              {
                title: 'Role-Based Access Control',
                items: ['Defined permissions per user type', 'Secure login authentication', 'Role-specific dashboards', 'Authorization levels enforced'],
              },
              {
                title: 'Complete Audit Trail',
                items: ['All submissions recorded', 'Every approval/validation logged', 'Full user action history', 'Timestamps on all events'],
              },
              {
                title: 'Automated Notifications',
                items: ['Schools notified of status changes', 'SCDE alerted on new submissions', 'CDE notified of SCDE approvals', 'PCU alerted for authorization'],
              },
              {
                title: 'Data Security & Integrity',
                items: ['Encrypted data storage', 'System administrator oversight', 'Regular integrity checks', 'PFM Act compliance'],
              },
            ].map((section) => (
              <Grid size={{ xs: 12, sm: 6 }} key={section.title}>
                <Box
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 3,
                    p: 3,
                  }}
                >
                  <Typography variant="h6" sx={{ color: 'secondary.light', fontWeight: 700, mb: 2 }}>
                    {section.title}
                  </Typography>
                  {section.items.map((item) => (
                    <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CheckCircleIcon sx={{ fontSize: 16, color: 'success.light' }} />
                      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Container maxWidth="md" sx={{ py: { xs: 8, md: 10 }, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', mb: 2 }}>
          Ready to Log In?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
          Access your role-based dashboard to manage, review, or authorize School Improvement Plans.
        </Typography>
        <Button
          component={Link}
          href="/login"
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{ fontWeight: 700, px: 5, py: 1.5, fontSize: '1rem' }}
        >
          Login to Dashboard
        </Button>
      </Container>

      {/* Footer */}
      <Box sx={{ bgcolor: 'primary.dark', py: 3 }}>
        <Container maxWidth="lg">
          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', display: 'block', textAlign: 'center' }}>
            &copy; {new Date().getFullYear()} Ministry of Education, Kenya. All rights reserved. | KPEEL Project Implementation Unit
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
