'use client';
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tab,
  Tabs,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  LinearProgress,
  Stack,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InboxIcon from '@mui/icons-material/Inbox';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AssessmentIcon from '@mui/icons-material/Assessment';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import SchoolIcon from '@mui/icons-material/School';
import MapIcon from '@mui/icons-material/Map';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';

const navItems = [
  { label: 'Dashboard', href: '/dashboard/cde', icon: <DashboardIcon /> },
  { label: 'Awaiting Validation', href: '/dashboard/cde/pending', icon: <InboxIcon />, badge: 7 },
  { label: 'Validated SIPs', href: '/dashboard/cde/validated', icon: <CheckCircleIcon /> },
  { label: 'Rejected', href: '/dashboard/cde/rejected', icon: <CancelIcon /> },
  { label: 'Sub-County Reports', href: '/dashboard/cde/reports', icon: <AssessmentIcon /> },
  { label: 'Notifications', href: '/dashboard/cde/notifications', icon: <NotificationsIcon />, badge: 4 },
];

const userInfo = {
  name: 'Dr. Peter Mwangi',
  role: 'County Director (CDE)',
  roleColor: '#c8a84b',
  email: 'cde@demo.ke',
  initials: 'PM',
};

const pendingValidation = [
  { ref: 'SIP-2025-011', school: 'Nairobi Primary', subCounty: 'Westlands', amount: 'KES 150,000', scdeDate: '2025-04-05' },
  { ref: 'SIP-2025-009', school: 'Mathare Primary', subCounty: 'Kasarani', amount: 'KES 175,000', scdeDate: '2025-04-04' },
  { ref: 'SIP-2025-007', school: 'Kibera Primary', subCounty: 'Langata', amount: 'KES 200,000', scdeDate: '2025-04-03' },
  { ref: 'SIP-2025-006', school: 'Embakasi Primary', subCounty: 'Embakasi', amount: 'KES 130,000', scdeDate: '2025-04-02' },
  { ref: 'SIP-2025-005', school: 'Makadara Girls', subCounty: 'Makadara', amount: 'KES 115,000', scdeDate: '2025-04-01' },
];

const subCountyStats = [
  { name: 'Westlands', submitted: 12, approved: 10, pending: 2, funds: 'KES 1.5M' },
  { name: 'Kasarani', submitted: 15, approved: 13, pending: 2, funds: 'KES 2.0M' },
  { name: 'Langata', submitted: 9, approved: 8, pending: 1, funds: 'KES 1.2M' },
  { name: 'Embakasi', submitted: 18, approved: 15, pending: 2, funds: 'KES 2.4M' },
  { name: 'Makadara', submitted: 11, approved: 9, pending: 0, funds: 'KES 1.3M' },
];

export default function CDEDashboard() {
  const [tab, setTab] = useState(0);
  const [reviewDialog, setReviewDialog] = useState<typeof pendingValidation[0] | null>(null);

  return (
    <DashboardLayout navItems={navItems} userInfo={userInfo}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>CDE Dashboard</Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back, {userInfo.name} — Nairobi County
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Awaiting Validation"
            value="7"
            subtitle="SCDE-approved SIPs"
            icon={<InboxIcon />}
            color="#c8a84b"
            trend={{ value: '+3 this week', positive: false }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Validated This Month"
            value="28"
            subtitle="Forwarded to PCU"
            icon={<CheckCircleIcon />}
            color="#2e7d32"
            trend={{ value: '+12%', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Sub-Counties"
            value="5"
            subtitle="Under Nairobi County"
            icon={<MapIcon />}
            color="#1a3a5c"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="County Fund Total"
            value="KES 8.4M"
            subtitle="Validated this year"
            icon={<AccountBalanceIcon />}
            color="#0288d1"
            trend={{ value: '+18%', positive: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Main content */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>SIP Validation Queue</Typography>

              <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Tab label={`Awaiting Validation (${pendingValidation.length})`} sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="Sub-County Breakdown" sx={{ textTransform: 'none', fontWeight: 600 }} />
              </Tabs>

              {tab === 0 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Reference</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>School</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Sub-County</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>SCDE Date</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {pendingValidation.map((sip) => (
                        <TableRow key={sip.ref} hover>
                          <TableCell sx={{ fontWeight: 600, color: 'primary.main', fontSize: '0.85rem' }}>{sip.ref}</TableCell>
                          <TableCell>{sip.school}</TableCell>
                          <TableCell>
                            <Chip label={sip.subCounty} size="small" variant="outlined" sx={{ fontSize: '0.72rem' }} />
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{sip.amount}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{sip.scdeDate}</TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Button size="small" variant="outlined" startIcon={<VisibilityIcon />} sx={{ fontSize: '0.75rem', py: 0.25 }} onClick={() => setReviewDialog(sip)}>
                                Review
                              </Button>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {tab === 1 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Sub-County</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Submitted</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Approved</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Pending</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Funds</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Progress</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {subCountyStats.map((sc) => {
                        const pct = Math.round((sc.approved / sc.submitted) * 100);
                        return (
                          <TableRow key={sc.name} hover>
                            <TableCell sx={{ fontWeight: 600 }}>{sc.name}</TableCell>
                            <TableCell>{sc.submitted}</TableCell>
                            <TableCell sx={{ color: 'success.main', fontWeight: 600 }}>{sc.approved}</TableCell>
                            <TableCell sx={{ color: sc.pending > 0 ? 'warning.main' : 'text.disabled', fontWeight: 600 }}>{sc.pending}</TableCell>
                            <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>{sc.funds}</TableCell>
                            <TableCell sx={{ width: 120 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LinearProgress
                                  variant="determinate"
                                  value={pct}
                                  sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: 'grey.200' }}
                                />
                                <Typography variant="caption" sx={{ fontWeight: 600, minWidth: 32 }}>{pct}%</Typography>
                              </Box>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Right panel */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>County Summary</Typography>
              {[
                { label: 'Total SIPs Received', value: 65, color: 'text.primary' },
                { label: 'Validated & Forwarded', value: 48, color: 'success.main' },
                { label: 'Rejected / Returned', value: 10, color: 'error.main' },
                { label: 'Pending Validation', value: 7, color: 'warning.main' },
                { label: 'Funds Disbursed', value: 38, color: 'info.main' },
              ].map((item) => (
                <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.25, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: item.color }}>{item.value}</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Processing Time</Typography>
              <Box sx={{ textAlign: 'center', py: 1.5 }}>
                <Typography variant="h3" sx={{ fontWeight: 800, color: 'primary.main' }}>2.4</Typography>
                <Typography variant="body2" color="text.secondary">Average days per review</Typography>
              </Box>
              <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label="Target: ≤ 3 days" color="success" size="small" />
                <Chip label="On Track" color="success" variant="outlined" size="small" />
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Fund Distribution</Typography>
              {subCountyStats.map((sc) => {
                const total = 8400000;
                const val = parseInt(sc.funds.replace(/[^0-9]/g, '')) * 1000;
                const pct = Math.round((val / total) * 100);
                return (
                  <Box key={sc.name} sx={{ mb: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>{sc.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{pct}%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={pct} sx={{ height: 6, borderRadius: 3, bgcolor: 'grey.100' }} />
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Review Dialog */}
      <Dialog open={Boolean(reviewDialog)} onClose={() => setReviewDialog(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: 'primary.main' }}>
          Validate SIP – {reviewDialog?.ref}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ py: 1 }}>
            {[
              { label: 'School', value: reviewDialog?.school },
              { label: 'Sub-County', value: reviewDialog?.subCounty },
              { label: 'Amount Requested', value: reviewDialog?.amount },
              { label: 'SCDE Approval Date', value: reviewDialog?.scdeDate },
            ].map((row) => (
              <Box key={row.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="body2" color="text.secondary">{row.label}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.value}</Typography>
              </Box>
            ))}
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Validation Notes (optional)"
              placeholder="Add any notes or rejection reasons..."
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => setReviewDialog(null)} variant="outlined">Cancel</Button>
          <Button variant="contained" color="error" startIcon={<ThumbDownIcon />} onClick={() => setReviewDialog(null)}>
            Reject
          </Button>
          <Button variant="contained" color="success" startIcon={<ThumbUpIcon />} onClick={() => setReviewDialog(null)}>
            Validate & Forward
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
