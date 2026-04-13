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
  Avatar,
  TextField,
  InputAdornment,
  Tab,
  Tabs,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InboxIcon from '@mui/icons-material/Inbox';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AssessmentIcon from '@mui/icons-material/Assessment';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import SchoolIcon from '@mui/icons-material/School';
import PendingIcon from '@mui/icons-material/Pending';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';

const navItems = [
  { label: 'Dashboard', href: '/dashboard/scde', icon: <DashboardIcon /> },
  { label: 'Pending Review', href: '/dashboard/scde/pending', icon: <InboxIcon />, badge: 5 },
  { label: 'Approved SIPs', href: '/dashboard/scde/approved', icon: <CheckCircleIcon /> },
  { label: 'Rejected SIPs', href: '/dashboard/scde/rejected', icon: <CancelIcon /> },
  { label: 'Reports', href: '/dashboard/scde/reports', icon: <AssessmentIcon /> },
  { label: 'Notifications', href: '/dashboard/scde/notifications', icon: <NotificationsIcon />, badge: 3 },
];

const userInfo = {
  name: 'Grace Wanjiku',
  role: 'Sub-County Director',
  roleColor: '#2e7d32',
  email: 'scde@demo.ke',
  initials: 'GW',
};

const pendingSIPs = [
  { ref: 'SIP-2025-014', school: 'Embakasi Primary', amount: 'KES 180,000', submitted: '2025-04-10', priority: 'High' },
  { ref: 'SIP-2025-015', school: 'Westlands Primary', amount: 'KES 130,000', submitted: '2025-04-09', priority: 'Normal' },
  { ref: 'SIP-2025-016', school: 'Karen Primary', amount: 'KES 200,000', submitted: '2025-04-08', priority: 'Normal' },
  { ref: 'SIP-2025-017', school: 'Umoja Primary', amount: 'KES 95,000', submitted: '2025-04-07', priority: 'Normal' },
  { ref: 'SIP-2025-018', school: 'Kasarani Primary', amount: 'KES 165,000', submitted: '2025-04-06', priority: 'High' },
];

const recentActions = [
  { ref: 'SIP-2025-011', school: 'Nairobi Primary', action: 'Approved', date: '2025-04-05', amount: 'KES 150,000' },
  { ref: 'SIP-2025-010', school: 'Pumwani Primary', action: 'Rejected', date: '2025-04-03', amount: 'KES 110,000' },
  { ref: 'SIP-2025-009', school: 'Mathare Primary', action: 'Approved', date: '2025-04-01', amount: 'KES 175,000' },
  { ref: 'SIP-2025-008', school: 'Makadara Primary', action: 'Approved', date: '2025-03-30', amount: 'KES 140,000' },
];

export default function SCDEDashboard() {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');
  const [reviewDialog, setReviewDialog] = useState<typeof pendingSIPs[0] | null>(null);

  const filteredPending = pendingSIPs.filter(
    (s) => s.school.toLowerCase().includes(search.toLowerCase()) || s.ref.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout navItems={navItems} userInfo={userInfo}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
          SCDE Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back, {userInfo.name} — Nairobi Sub-County
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Pending Review"
            value="5"
            subtitle="Requires attention"
            icon={<PendingIcon />}
            color="#ed6c02"
            trend={{ value: '+2 this week', positive: false }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Approved This Month"
            value="12"
            subtitle="Forwarded to CDE"
            icon={<CheckCircleIcon />}
            color="#2e7d32"
            trend={{ value: '+20%', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Schools"
            value="48"
            subtitle="Under sub-county"
            icon={<SchoolIcon />}
            color="#1a3a5c"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Funds Approved"
            value="KES 2.1M"
            subtitle="This fiscal year"
            icon={<AccountBalanceIcon />}
            color="#0288d1"
            trend={{ value: '+15%', positive: true }}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Pending SIPs */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>SIP Review Queue</Typography>
                  <Badge badgeContent={pendingSIPs.length} color="error" />
                </Box>
                <TextField
                  size="small"
                  placeholder="Search SIPs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ fontSize: 18, color: 'text.disabled' }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{ width: 220 }}
                />
              </Box>

              <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Tab label={`Pending (${pendingSIPs.length})`} sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="Recent Actions" sx={{ textTransform: 'none', fontWeight: 600 }} />
              </Tabs>

              {tab === 0 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Reference</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>School</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Submitted</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Priority</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredPending.map((sip) => (
                        <TableRow key={sip.ref} hover>
                          <TableCell sx={{ fontWeight: 600, color: 'primary.main', fontSize: '0.85rem' }}>{sip.ref}</TableCell>
                          <TableCell>{sip.school}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{sip.amount}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{sip.submitted}</TableCell>
                          <TableCell>
                            <Chip
                              label={sip.priority}
                              size="small"
                              color={sip.priority === 'High' ? 'error' : 'default'}
                              sx={{ fontWeight: 600, fontSize: '0.72rem' }}
                            />
                          </TableCell>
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
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Reference</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>School</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Action</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Date</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentActions.map((a) => (
                        <TableRow key={a.ref} hover>
                          <TableCell sx={{ fontWeight: 600, color: 'primary.main', fontSize: '0.85rem' }}>{a.ref}</TableCell>
                          <TableCell>{a.school}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>{a.amount}</TableCell>
                          <TableCell>
                            <Chip
                              label={a.action}
                              size="small"
                              color={a.action === 'Approved' ? 'success' : 'error'}
                              sx={{ fontWeight: 600, fontSize: '0.72rem' }}
                            />
                          </TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{a.date}</TableCell>
                        </TableRow>
                      ))}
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
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Review Summary</Typography>
              {[
                { label: 'Total Submitted', value: 68, color: 'primary.main' },
                { label: 'Approved', value: 52, color: 'success.main' },
                { label: 'Rejected / Returned', value: 11, color: 'error.main' },
                { label: 'Pending Review', value: 5, color: 'warning.main' },
              ].map((item) => (
                <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.25, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: item.color }}>
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Compliance Rate</Typography>
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h2" sx={{ fontWeight: 800, color: 'success.main' }}>87%</Typography>
                <Typography variant="body2" color="text.secondary">SIPs compliant with Ministry guidelines</Typography>
              </Box>
              <Box sx={{ mt: 2 }}>
                {[
                  { label: 'Budget accuracy', value: '92%' },
                  { label: 'Documentation', value: '88%' },
                  { label: 'Timeline adherence', value: '81%' },
                ].map((item) => (
                  <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>{item.value}</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Review Dialog */}
      <Dialog open={Boolean(reviewDialog)} onClose={() => setReviewDialog(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: 'primary.main' }}>
          Review SIP – {reviewDialog?.ref}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ py: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary">School</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{reviewDialog?.school}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary">Amount Requested</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{reviewDialog?.amount}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary">Date Submitted</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{reviewDialog?.submitted}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary">Priority</Typography>
              <Chip label={reviewDialog?.priority} size="small" color={reviewDialog?.priority === 'High' ? 'error' : 'default'} />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Review Notes (optional)"
              placeholder="Add notes or reasons for rejection..."
              sx={{ mt: 2 }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => setReviewDialog(null)} variant="outlined">Cancel</Button>
          <Button
            variant="contained"
            color="error"
            startIcon={<ThumbDownIcon />}
            onClick={() => setReviewDialog(null)}
          >
            Return for Revision
          </Button>
          <Button
            variant="contained"
            color="success"
            startIcon={<ThumbUpIcon />}
            onClick={() => setReviewDialog(null)}
          >
            Approve
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
