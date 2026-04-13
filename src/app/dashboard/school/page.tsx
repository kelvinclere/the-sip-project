'use client';
import React from 'react';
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
  LinearProgress,
  Alert,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DescriptionIcon from '@mui/icons-material/Description';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AssessmentIcon from '@mui/icons-material/Assessment';
import NotificationsIcon from '@mui/icons-material/Notifications';
import HelpIcon from '@mui/icons-material/Help';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import CancelIcon from '@mui/icons-material/Cancel';
import WarningIcon from '@mui/icons-material/Warning';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';

const navItems = [
  { label: 'Dashboard', href: '/dashboard/school', icon: <DashboardIcon /> },
  { label: 'My SIPs', href: '/dashboard/school/sips', icon: <DescriptionIcon /> },
  { label: 'Submit SIP', href: '/dashboard/school/submit', icon: <UploadFileIcon /> },
  { label: 'Reports', href: '/dashboard/school/reports', icon: <AssessmentIcon /> },
  { label: 'Notifications', href: '/dashboard/school/notifications', icon: <NotificationsIcon />, badge: 2 },
  { label: 'Help & Support', href: '/dashboard/school/help', icon: <HelpIcon /> },
];

const userInfo = {
  name: 'John Kamau',
  role: 'Head of Institution',
  roleColor: '#1a3a5c',
  email: 'school@demo.ke',
  initials: 'JK',
};

const sipHistory = [
  { ref: 'SIP-2025-011', year: '2025', amount: 'KES 150,000', status: 'CDE Validated', date: '2025-03-15' },
  { ref: 'SIP-2024-008', year: '2024', amount: 'KES 120,000', status: 'Completed', date: '2024-11-20' },
  { ref: 'SIP-2024-003', year: '2024', amount: 'KES 95,000', status: 'Completed', date: '2024-07-10' },
];

const activities = [
  { name: 'Library Construction', budget: 60000, spent: 45000, status: 'In Progress' },
  { name: 'Sanitation Improvement', budget: 40000, spent: 40000, status: 'Completed' },
  { name: 'Teacher Training', budget: 30000, spent: 12000, status: 'In Progress' },
  { name: 'ICT Equipment Purchase', budget: 20000, spent: 0, status: 'Pending' },
];

const notifications = [
  { message: 'Your SIP-2025-011 has been validated by the CDE', time: '2 hours ago', type: 'success' },
  { message: 'Fund disbursement of KES 150,000 is pending authorization', time: '1 day ago', type: 'info' },
];

function getStatusChip(status: string) {
  const map: Record<string, { color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'; icon: React.ReactNode }> = {
    Draft: { color: 'default', icon: <PendingIcon sx={{ fontSize: 14 }} /> },
    Submitted: { color: 'primary', icon: <PendingIcon sx={{ fontSize: 14 }} /> },
    'SCDE Approved': { color: 'info', icon: <CheckCircleIcon sx={{ fontSize: 14 }} /> },
    'CDE Validated': { color: 'warning', icon: <CheckCircleIcon sx={{ fontSize: 14 }} /> },
    Authorized: { color: 'secondary', icon: <CheckCircleIcon sx={{ fontSize: 14 }} /> },
    'Funds Disbursed': { color: 'success', icon: <AccountBalanceIcon sx={{ fontSize: 14 }} /> },
    'Implementation Ongoing': { color: 'primary', icon: <PendingIcon sx={{ fontSize: 14 }} /> },
    Completed: { color: 'success', icon: <CheckCircleIcon sx={{ fontSize: 14 }} /> },
    Rejected: { color: 'error', icon: <CancelIcon sx={{ fontSize: 14 }} /> },
  };
  const config = map[status] || { color: 'default' as const, icon: null };
  return (
    <Chip
      label={status}
      color={config.color}
      size="small"
      icon={config.icon as React.ReactElement}
      sx={{ fontWeight: 600, fontSize: '0.75rem' }}
    />
  );
}

export default function SchoolDashboard() {
  return (
    <DashboardLayout navItems={navItems} userInfo={userInfo}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
          School Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back, {userInfo.name} — Nairobi Primary School
        </Typography>
      </Box>

      {/* Active SIP Alert */}
      <Alert
        severity="info"
        icon={<CheckCircleIcon />}
        sx={{ mb: 3, borderRadius: 2 }}
        action={
          <Button size="small" color="inherit" sx={{ fontWeight: 600 }}>
            View SIP
          </Button>
        }
      >
        <strong>SIP-2025-011</strong> has been validated by the County Director and is awaiting fund authorization.
      </Alert>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total SIPs Submitted"
            value="3"
            subtitle="All years"
            icon={<DescriptionIcon />}
            color="#1a3a5c"
            trend={{ value: '1 new this year', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Current SIP Status"
            value="CDE Validated"
            subtitle="SIP-2025-011"
            icon={<CheckCircleIcon />}
            color="#c8a84b"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Funds Received (Total)"
            value="KES 215K"
            subtitle="Across all SIPs"
            icon={<AccountBalanceIcon />}
            color="#2e7d32"
            trend={{ value: '+25%', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Pending Actions"
            value="1"
            subtitle="Submit implementation report"
            icon={<WarningIcon />}
            color="#ed6c02"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* SIP History */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>My SIP History</Typography>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<AddIcon />}
                  sx={{ fontWeight: 600 }}
                >
                  New SIP
                </Button>
              </Box>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Reference</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Year</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Amount</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {sipHistory.map((sip) => (
                      <TableRow key={sip.ref} hover>
                        <TableCell sx={{ fontWeight: 600, color: 'primary.main', fontSize: '0.85rem' }}>{sip.ref}</TableCell>
                        <TableCell>{sip.year}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{sip.amount}</TableCell>
                        <TableCell>{getStatusChip(sip.status)}</TableCell>
                        <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{sip.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          {/* Activity Progress */}
          <Card sx={{ mt: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Current SIP – Activity Progress
              </Typography>
              {activities.map((activity) => {
                const pct = Math.round((activity.spent / activity.budget) * 100);
                return (
                  <Box key={activity.name} sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{activity.name}</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          KES {activity.spent.toLocaleString()} / {activity.budget.toLocaleString()}
                        </Typography>
                        <Chip
                          label={activity.status}
                          size="small"
                          color={activity.status === 'Completed' ? 'success' : activity.status === 'In Progress' ? 'primary' : 'default'}
                          sx={{ fontSize: '0.7rem', height: 20 }}
                        />
                      </Box>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: activity.status === 'Completed' ? 'success.main' : 'primary.main',
                        },
                      }}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                      {pct}% utilization
                    </Typography>
                  </Box>
                );
              })}
            </CardContent>
          </Card>
        </Grid>

        {/* Right Panel */}
        <Grid size={{ xs: 12, lg: 4 }}>
          {/* Notifications */}
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Recent Notifications</Typography>
              {notifications.map((n, i) => (
                <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                  <Avatar sx={{ bgcolor: n.type === 'success' ? 'success.main' : 'info.main', width: 32, height: 32 }}>
                    {n.type === 'success' ? <CheckCircleIcon sx={{ fontSize: 16 }} /> : <NotificationsIcon sx={{ fontSize: 16 }} />}
                  </Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ lineHeight: 1.4 }}>{n.message}</Typography>
                    <Typography variant="caption" color="text.secondary">{n.time}</Typography>
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card sx={{ mt: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Quick Actions</Typography>
              <List disablePadding>
                {[
                  { label: 'Start New SIP', icon: <AddIcon />, color: '#1a3a5c' },
                  { label: 'Upload Document', icon: <UploadFileIcon />, color: '#2e7d32' },
                  { label: 'Submit Report', icon: <AssessmentIcon />, color: '#c8a84b' },
                ].map((action) => (
                  <ListItem key={action.label} disablePadding sx={{ mb: 1 }}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Box sx={{ color: action.color }}>{action.icon}</Box>}
                      sx={{
                        justifyContent: 'flex-start',
                        borderColor: 'divider',
                        color: 'text.primary',
                        '&:hover': { borderColor: action.color, bgcolor: `${action.color}08` },
                        fontWeight: 600,
                        py: 1,
                      }}
                    >
                      {action.label}
                    </Button>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Workflow Status */}
          <Card sx={{ mt: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>SIP-2025-011 Journey</Typography>
              <Divider sx={{ mb: 2 }} />
              {[
                { step: 'Submitted', done: true },
                { step: 'SCDE Approved', done: true },
                { step: 'CDE Validated', done: true },
                { step: 'Fund Authorized', done: false },
                { step: 'Funds Disbursed', done: false },
                { step: 'Implementation', done: false },
              ].map((s, i) => (
                <Box key={s.step} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <Avatar
                    sx={{
                      width: 24,
                      height: 24,
                      bgcolor: s.done ? 'success.main' : 'grey.300',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                    }}
                  >
                    {s.done ? <CheckCircleIcon sx={{ fontSize: 14 }} /> : i + 1}
                  </Avatar>
                  <Typography variant="body2" sx={{ color: s.done ? 'text.primary' : 'text.disabled', fontWeight: s.done ? 600 : 400 }}>
                    {s.step}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
