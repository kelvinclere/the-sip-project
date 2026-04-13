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
  Avatar,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Alert,
  IconButton,
  Tooltip,
  Stack,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import SecurityIcon from '@mui/icons-material/Security';
import AssessmentIcon from '@mui/icons-material/Assessment';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import BlockIcon from '@mui/icons-material/Block';
import SearchIcon from '@mui/icons-material/Search';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StorageIcon from '@mui/icons-material/Storage';
import BugReportIcon from '@mui/icons-material/BugReport';
import HistoryIcon from '@mui/icons-material/History';
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';

const navItems = [
  { label: 'Dashboard', href: '/dashboard/admin', icon: <DashboardIcon /> },
  { label: 'User Management', href: '/dashboard/admin/users', icon: <PeopleIcon /> },
  { label: 'Roles & Permissions', href: '/dashboard/admin/roles', icon: <SecurityIcon /> },
  { label: 'Audit Logs', href: '/dashboard/admin/audit', icon: <HistoryIcon /> },
  { label: 'System Health', href: '/dashboard/admin/health', icon: <StorageIcon /> },
  { label: 'Reports', href: '/dashboard/admin/reports', icon: <AssessmentIcon /> },
  { label: 'Notifications', href: '/dashboard/admin/notifications', icon: <NotificationsIcon />, badge: 2 },
  { label: 'System Settings', href: '/dashboard/admin/settings', icon: <SettingsIcon /> },
];

const userInfo = {
  name: 'Alex Otieno',
  role: 'System Administrator',
  roleColor: '#d32f2f',
  email: 'admin@demo.ke',
  initials: 'AO',
};

type Role = 'School' | 'SCDE' | 'CDE' | 'HQ' | 'Admin';
const roleColors: Record<Role, string> = {
  School: '#1a3a5c',
  SCDE: '#2e7d32',
  CDE: '#c8a84b',
  HQ: '#0288d1',
  Admin: '#d32f2f',
};

const users = [
  { id: 1, name: 'John Kamau', email: 'school@demo.ke', role: 'School' as Role, region: 'Nairobi Primary', status: 'Active', lastLogin: '2025-04-13' },
  { id: 2, name: 'Grace Wanjiku', email: 'scde@demo.ke', role: 'SCDE' as Role, region: 'Nairobi Sub-County', status: 'Active', lastLogin: '2025-04-13' },
  { id: 3, name: 'Dr. Peter Mwangi', email: 'cde@demo.ke', role: 'CDE' as Role, region: 'Nairobi County', status: 'Active', lastLogin: '2025-04-12' },
  { id: 4, name: 'Dr. Amina Hassan', email: 'hq@demo.ke', role: 'HQ' as Role, region: 'National – PCU', status: 'Active', lastLogin: '2025-04-13' },
  { id: 5, name: 'James Njoroge', email: 'scde2@demo.ke', role: 'SCDE' as Role, region: 'Mombasa Sub-County', status: 'Active', lastLogin: '2025-04-11' },
  { id: 6, name: 'Faith Achieng', email: 'school2@demo.ke', role: 'School' as Role, region: 'Mombasa Primary', status: 'Inactive', lastLogin: '2025-03-28' },
];

const auditLogs = [
  { user: 'Grace Wanjiku', action: 'Approved SIP-2025-011', timestamp: '2025-04-13 14:23', ipAddress: '192.168.1.10' },
  { user: 'Dr. Peter Mwangi', action: 'Validated SIP-2025-009', timestamp: '2025-04-13 11:15', ipAddress: '192.168.1.11' },
  { user: 'John Kamau', action: 'Submitted SIP-2025-014', timestamp: '2025-04-13 09:42', ipAddress: '192.168.1.12' },
  { user: 'Dr. Amina Hassan', action: 'Authorized funds SIP-2025-004', timestamp: '2025-04-12 16:30', ipAddress: '192.168.1.13' },
  { user: 'Alex Otieno', action: 'Created user account: Faith Achieng', timestamp: '2025-04-12 10:00', ipAddress: '192.168.1.1' },
];

const systemHealth = [
  { service: 'Database', status: 'Healthy', uptime: '99.9%', responseTime: '45ms' },
  { service: 'Auth Service', status: 'Healthy', uptime: '99.7%', responseTime: '23ms' },
  { service: 'File Storage', status: 'Healthy', uptime: '99.8%', responseTime: '120ms' },
  { service: 'Email Service', status: 'Warning', uptime: '98.2%', responseTime: '340ms' },
  { service: 'API Gateway', status: 'Healthy', uptime: '99.9%', responseTime: '18ms' },
];

export default function AdminDashboard() {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');
  const [addUserDialog, setAddUserDialog] = useState(false);
  const [newRole, setNewRole] = useState('');

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout navItems={navItems} userInfo={userInfo}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>System Administration</Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome back, {userInfo.name} — Full system access
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Users"
            value={users.length}
            subtitle={`${users.filter((u) => u.status === 'Active').length} active`}
            icon={<PeopleIcon />}
            color="#d32f2f"
            trend={{ value: '+2 this month', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="System Uptime"
            value="99.8%"
            subtitle="Last 30 days"
            icon={<StorageIcon />}
            color="#2e7d32"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Audit Events Today"
            value="47"
            subtitle="Across all users"
            icon={<HistoryIcon />}
            color="#0288d1"
            trend={{ value: '+12%', positive: true }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Pending Issues"
            value="1"
            subtitle="Email service warning"
            icon={<BugReportIcon />}
            color="#ed6c02"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Main panel */}
        <Grid size={{ xs: 12, lg: 9 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Tab label="User Management" sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="Audit Logs" sx={{ textTransform: 'none', fontWeight: 600 }} />
                <Tab label="System Health" sx={{ textTransform: 'none', fontWeight: 600 }} />
              </Tabs>

              {tab === 0 && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <TextField
                      size="small"
                      placeholder="Search users..."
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
                      sx={{ width: 240 }}
                    />
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() => setAddUserDialog(true)}
                      sx={{ fontWeight: 600 }}
                    >
                      Add User
                    </Button>
                  </Box>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          {['User', 'Email', 'Role', 'Region', 'Status', 'Last Login', 'Actions'].map((h) => (
                            <TableCell key={h} sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredUsers.map((user) => (
                          <TableRow key={user.id} hover>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar sx={{ bgcolor: roleColors[user.role], width: 30, height: 30, fontSize: '0.72rem', fontWeight: 700 }}>
                                  {user.name.split(' ').map((n) => n[0]).join('')}
                                </Avatar>
                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{user.name}</Typography>
                              </Box>
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.82rem', color: 'text.secondary' }}>{user.email}</TableCell>
                            <TableCell>
                              <Chip
                                label={user.role}
                                size="small"
                                sx={{ bgcolor: `${roleColors[user.role]}18`, color: roleColors[user.role], fontWeight: 600, fontSize: '0.72rem' }}
                              />
                            </TableCell>
                            <TableCell sx={{ fontSize: '0.82rem' }}>{user.region}</TableCell>
                            <TableCell>
                              <Chip
                                label={user.status}
                                size="small"
                                color={user.status === 'Active' ? 'success' : 'default'}
                                sx={{ fontWeight: 600, fontSize: '0.72rem' }}
                              />
                            </TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{user.lastLogin}</TableCell>
                            <TableCell>
                              <Stack direction="row" spacing={0.5}>
                                <Tooltip title="Edit user">
                                  <IconButton size="small" sx={{ color: 'primary.main' }}>
                                    <EditIcon sx={{ fontSize: 16 }} />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Suspend user">
                                  <IconButton size="small" sx={{ color: 'error.main' }}>
                                    <BlockIcon sx={{ fontSize: 16 }} />
                                  </IconButton>
                                </Tooltip>
                              </Stack>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}

              {tab === 1 && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {['User', 'Action', 'Timestamp', 'IP Address'].map((h) => (
                          <TableCell key={h} sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {auditLogs.map((log, i) => (
                        <TableRow key={i} hover>
                          <TableCell sx={{ fontWeight: 600, fontSize: '0.85rem' }}>{log.user}</TableCell>
                          <TableCell>{log.action}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem', fontFamily: 'monospace' }}>{log.timestamp}</TableCell>
                          <TableCell sx={{ color: 'text.secondary', fontSize: '0.8rem', fontFamily: 'monospace' }}>{log.ipAddress}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {tab === 2 && (
                <>
                  <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>
                    Email Service is experiencing high response times. Consider investigating.
                  </Alert>
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          {['Service', 'Status', 'Uptime', 'Response Time'].map((h) => (
                            <TableCell key={h} sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', textTransform: 'uppercase' }}>{h}</TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {systemHealth.map((svc) => (
                          <TableRow key={svc.service} hover>
                            <TableCell sx={{ fontWeight: 600 }}>{svc.service}</TableCell>
                            <TableCell>
                              <Chip
                                label={svc.status}
                                size="small"
                                color={svc.status === 'Healthy' ? 'success' : 'warning'}
                                icon={svc.status === 'Healthy' ? <CheckCircleIcon sx={{ fontSize: '14px !important' }} /> : undefined}
                                sx={{ fontWeight: 600, fontSize: '0.72rem' }}
                              />
                            </TableCell>
                            <TableCell sx={{ fontWeight: 600, color: 'success.main' }}>{svc.uptime}</TableCell>
                            <TableCell sx={{ fontFamily: 'monospace', color: svc.status === 'Warning' ? 'warning.main' : 'text.primary', fontWeight: 600 }}>
                              {svc.responseTime}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Right panel */}
        <Grid size={{ xs: 12, lg: 3 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Users by Role</Typography>
              {(Object.entries(roleColors) as [Role, string][]).map(([role, color]) => {
                const count = users.filter((u) => u.role === role).length;
                return (
                  <Box key={role} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }} />
                      <Typography variant="body2">{role}</Typography>
                    </Box>
                    <Chip label={count} size="small" sx={{ bgcolor: `${color}18`, color, fontWeight: 700 }} />
                  </Box>
                );
              })}
            </CardContent>
          </Card>

          <Card sx={{ mt: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>System Settings</Typography>
              {[
                { label: 'Email Notifications', defaultVal: true },
                { label: 'Two-Factor Auth', defaultVal: false },
                { label: 'Maintenance Mode', defaultVal: false },
                { label: 'Audit Logging', defaultVal: true },
              ].map((setting) => (
                <FormControlLabel
                  key={setting.label}
                  control={<Switch defaultChecked={setting.defaultVal} size="small" color="primary" />}
                  label={<Typography variant="body2">{setting.label}</Typography>}
                  sx={{ display: 'flex', justifyContent: 'space-between', ml: 0, mr: 0, mb: 0.5 }}
                  labelPlacement="start"
                />
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Add User Dialog */}
      <Dialog open={addUserDialog} onClose={() => setAddUserDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>Add New User</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField fullWidth label="Full Name" placeholder="e.g. Jane Doe" />
            <TextField fullWidth label="Email Address" type="email" placeholder="user@example.ke" />
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select value={newRole} label="Role" onChange={(e) => setNewRole(e.target.value)}>
                {Object.entries(roleColors).map(([role]) => (
                  <MenuItem key={role} value={role}>{role}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField fullWidth label="Region / Institution" placeholder="e.g. Nairobi Primary School" />
            <TextField fullWidth label="Temporary Password" type="password" placeholder="Min. 8 characters" />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={() => setAddUserDialog(false)} variant="outlined">Cancel</Button>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddUserDialog(false)}>
            Create User
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardLayout>
  );
}
