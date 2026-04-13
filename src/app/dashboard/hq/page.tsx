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
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Stack,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InboxIcon from '@mui/icons-material/Inbox';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AssessmentIcon from '@mui/icons-material/Assessment';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MoneyIcon from '@mui/icons-material/AttachMoney';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SendIcon from '@mui/icons-material/Send';
import PieChartIcon from '@mui/icons-material/PieChart';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SchoolIcon from '@mui/icons-material/School';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';

const navItems = [
  { label: 'Dashboard', href: '/dashboard/hq', icon: <DashboardIcon /> },
  { label: 'Authorize Funds', href: '/dashboard/hq/authorize', icon: <InboxIcon />, badge: 8 },
  { label: 'Fund Disbursements', href: '/dashboard/hq/disbursements', icon: <AccountBalanceIcon /> },
  { label: 'National Overview', href: '/dashboard/hq/overview', icon: <PieChartIcon /> },
  { label: 'Analytics', href: '/dashboard/hq/analytics', icon: <TrendingUpIcon /> },
  { label: 'Reports', href: '/dashboard/hq/reports', icon: <AssessmentIcon /> },
  { label: 'Notifications', href: '/dashboard/hq/notifications', icon: <NotificationsIcon />, badge: 6 },
];

const userInfo = {
  name: 'Dr. Amina Hassan',
  role: 'PCU / HQ Officer',
  roleColor: '#0288d1',
  email: 'hq@demo.ke',
  initials: 'AH',
};

const pendingAuthorization = [
  { ref: 'SIP-2025-011', school: 'Nairobi Primary', county: 'Nairobi', amount: 'KES 150,000', cdeDate: '2025-04-08', priority: 'High' },
  { ref: 'SIP-2025-009', school: 'Mombasa Primary', county: 'Mombasa', amount: 'KES 200,000', cdeDate: '2025-04-07', priority: 'Normal' },
  { ref: 'SIP-2025-007', school: 'Kisumu Girls', county: 'Kisumu', amount: 'KES 175,000', cdeDate: '2025-04-06', priority: 'High' },
  { ref: 'SIP-2025-006', school: 'Nakuru Boys', county: 'Nakuru', amount: 'KES 180,000', cdeDate: '2025-04-05', priority: 'Normal' },
  { ref: 'SIP-2025-005', school: 'Eldoret Primary', county: 'Uasin Gishu', amount: 'KES 120,000', cdeDate: '2025-04-04', priority: 'Normal' },
];

const recentDisbursements = [
  { ref: 'SIP-2025-004', school: 'Thika Primary', county: 'Kiambu', amount: 'KES 165,000', date: '2025-04-03', status: 'Disbursed' },
  { ref: 'SIP-2025-003', school: 'Nyeri Central', county: 'Nyeri', amount: 'KES 140,000', date: '2025-04-02', status: 'Disbursed' },
  { ref: 'SIP-2025-002', school: 'Meru Primary', county: 'Meru', amount: 'KES 195,000', date: '2025-04-01', status: 'Disbursed' },
  { ref: 'SIP-2025-001', school: 'Garissa Boys', county: 'Garissa', amount: 'KES 110,000', date: '2025-03-31', status: 'Disbursed' },
];

const countyProgress = [
  { county: 'Nairobi', submitted: 65, disbursed: 38, funds: 8.4 },
  { county: 'Mombasa', submitted: 42, disbursed: 28, funds: 5.6 },
  { county: 'Kisumu', submitted: 38, disbursed: 22, funds: 4.4 },
  { county: 'Nakuru', submitted: 51, disbursed: 34, funds: 6.8 },
  { county: 'Uasin Gishu', submitted: 29, disbursed: 18, funds: 3.6 },
];

export default function HQDashboard() {
  const [tab, setTab] = useState(0);
  const [authDialog, setAuthDialog] = useState<typeof pendingAuthorization[0] | null>(null);

  return (
    <DashboardLayout navItems={navItems} userInfo={userInfo}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>PCU / HQ Dashboard</Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back, {userInfo.name} — Project Coordination Unit
        </Typography>
      </Box>

      {/* Alert */}
      <Alert
        severity="warning"
        sx={{ mb: 3, borderRadius: 2 }}
        action={
          <Button size="small" color="inherit" sx={{ fontWeight: 600 }}>
            Authorize Now
          </Button>
        }
      >
        <strong>8 SIPs</strong> are awaiting fund authorization. Total value: <strong>KES 1.5M</strong>
      </Alert>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Pending Authorization"
            value="8"
            subtitle="CDE-validated SIPs"
            icon={<InboxIcon />}
            color="#ed6c02"
            trend={{ value: '+5 this week', positive: false }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Funds Authorized"
            value="KES 45.2M"
            subtitle="This fiscal year"
            icon={<MoneyIcon />}
            color="#0288d1"
            trend={{ value: '+22%', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total SIPs (National)"
            value="1,284"
            subtitle="Across 47 counties"
            icon={<SchoolIcon />}
            color="#1a3a5c"
            trend={{ value: '+8%', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Completed SIPs"
            value="412"
            subtitle="Fully implemented"
            icon={<CheckCircleIcon />}
            color="#2e7d32"
            trend={{ value: '+30%', positive: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Main table */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Fund Authorization Queue</Typography>
              <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Tab label={`Pending Authorization (${pendingAuthorization.length})`} sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="Recent Disbursements" sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="County Overview" sx={{ textTransform: 'none', fontWeight: 600 }} />
              </Tabs>

              {tab === 0 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {['Reference', 'School', 'County', 'Amount', 'CDE Date', 'Priority', 'Actions'].map((h) => (
                          <TableCell key={h} sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {pendingAuthorization.map((sip) => (
                        <TableRow key={sip.ref} hover>
                          <TableCell sx={{ fontWeight: 600, color: 'primary.main', fontSize: '0.85rem' }}>{sip.ref}</TableCell>
                          <TableCell>{sip.school}</TableCell>
                          <TableCell>{sip.county}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{sip.amount}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{sip.cdeDate}</TableCell>
                          <TableCell>
                            <Chip label={sip.priority} size="small" color={sip.priority === 'High' ? 'error' : 'default'} sx={{ fontWeight: 600, fontSize: '0.72rem' }} />
                          </TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Button size="small" variant="outlined" startIcon={<VisibilityIcon />} sx={{ fontSize: '0.75rem', py: 0.25 }} onClick={() => setAuthDialog(sip)}>
                                Authorize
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
                        {['Reference', 'School', 'County', 'Amount', 'Date', 'Status'].map((h) => (
                          <TableCell key={h} sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentDisbursements.map((d) => (
                        <TableRow key={d.ref} hover>
                          <TableCell sx={{ fontWeight: 600, color: 'primary.main', fontSize: '0.85rem' }}>{d.ref}</TableCell>
                          <TableCell>{d.school}</TableCell>
                          <TableCell>{d.county}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{d.amount}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{d.date}</TableCell>
                          <TableCell>
                            <Chip label={d.status} size="small" color="success" sx={{ fontWeight: 600, fontSize: '0.72rem' }} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {tab === 2 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {['County', 'Submitted', 'Disbursed', 'Funds (M)', 'Progress'].map((h) => (
                          <TableCell key={h} sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {countyProgress.map((c) => {
                        const pct = Math.round((c.disbursed / c.submitted) * 100);
                        return (
                          <TableRow key={c.county} hover>
                            <TableCell sx={{ fontWeight: 600 }}>{c.county}</TableCell>
                            <TableCell>{c.submitted}</TableCell>
                            <TableCell sx={{ color: 'success.main', fontWeight: 600 }}>{c.disbursed}</TableCell>
                            <TableCell sx={{ color: 'info.main', fontWeight: 600 }}>KES {c.funds}M</TableCell>
                            <TableCell sx={{ width: 140 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LinearProgress variant="determinate" value={pct} sx={{ flex: 1, height: 6, borderRadius: 3 }} />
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
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>National Overview</Typography>
              {[
                { label: 'Total SIPs', value: '1,284', color: 'text.primary' },
                { label: 'Funds Authorized', value: 'KES 45.2M', color: 'info.main' },
                { label: 'Pending Review', value: '87', color: 'warning.main' },
                { label: 'Completed', value: '412', color: 'success.main' },
                { label: 'Counties Active', value: '47', color: 'primary.main' },
                { label: 'Implementation Rate', value: '72%', color: 'secondary.main' },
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
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Fund Utilization Rate</Typography>
              <Box sx={{ textAlign: 'center', py: 1.5 }}>
                <Typography variant="h2" sx={{ fontWeight: 800, color: 'info.main' }}>78%</Typography>
                <Typography variant="body2" color="text.secondary">Of disbursed funds utilized</Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={78}
                sx={{ height: 10, borderRadius: 5, bgcolor: 'grey.200', mt: 1 }}
                color="info"
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                <Typography variant="caption" color="text.secondary">0%</Typography>
                <Typography variant="caption" color="text.secondary">Target: 85%</Typography>
                <Typography variant="caption" color="text.secondary">100%</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Authorization Dialog */}
      <Dialog open={Boolean(authDialog)} onClose={() => setAuthDialog(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: 'primary.main' }}>
          Authorize Fund Release – {authDialog?.ref}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ py: 1 }}>
            {[
              { label: 'School', value: authDialog?.school },
              { label: 'County', value: authDialog?.county },
              { label: 'Amount to Authorize', value: authDialog?.amount },
              { label: 'CDE Validation Date', value: authDialog?.cdeDate },
            ].map((row) => (
              <Box key={row.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="body2" color="text.secondary">{row.label}</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.value}</Typography>
              </Box>
            ))}
            <Alert severity="info" sx={{ mt: 2, borderRadius: 2 }}>
              Authorizing this will trigger fund disbursement to the school&apos;s designated account.
            </Alert>
            <TextField
              fullWidth
              multiline
              rows={2}
              label="Authorization Notes (optional)"
              placeholder="Any notes for this authorization..."
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => setAuthDialog(null)} variant="outlined">Cancel</Button>
          <Button variant="contained" color="error" onClick={() => setAuthDialog(null)}>
            Reject
          </Button>
          <Button
            variant="contained"
            color="success"
            startIcon={<SendIcon />}
            onClick={() => setAuthDialog(null)}
          >
            Authorize & Disburse
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
