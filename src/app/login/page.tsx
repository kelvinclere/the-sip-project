'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Chip,
  Divider,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LoginIcon from '@mui/icons-material/Login';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';

type Role = 'school' | 'scde' | 'cde' | 'hq' | 'admin';

const roleConfig: Record<Role, { label: string; dashboard: string; color: string }> = {
  school: { label: 'School (Head of Institution)', dashboard: '/dashboard/school', color: '#1a3a5c' },
  scde: { label: 'Sub-County Director (SCDE)', dashboard: '/dashboard/scde', color: '#2e7d32' },
  cde: { label: 'County Director (CDE)', dashboard: '/dashboard/cde', color: '#c8a84b' },
  hq: { label: 'PCU / HQ (KPEEL & SEEQIP)', dashboard: '/dashboard/hq', color: '#0288d1' },
  admin: { label: 'System Administrator', dashboard: '/dashboard/admin', color: '#d32f2f' },
};

// Demo credentials for each role
const demoCredentials: Record<Role, { email: string; password: string }> = {
  school: { email: 'school@demo.ke', password: 'school123' },
  scde: { email: 'scde@demo.ke', password: 'scde123' },
  cde: { email: 'cde@demo.ke', password: 'cde123' },
  hq: { email: 'hq@demo.ke', password: 'hq123' },
  admin: { email: 'admin@demo.ke', password: 'admin123' },
};

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>('school');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDemoFill = () => {
    setEmail(demoCredentials[role].email);
    setPassword(demoCredentials[role].password);
    setError('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    const creds = demoCredentials[role];
    if (email === creds.email && password === creds.password) {
      router.push(roleConfig[role].dashboard);
    } else {
      setError('Invalid email or password. Use the demo credentials for this role.');
      setLoading(false);
    }
  };

  const currentRole = roleConfig[role];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0d1f33 0%, #1a3a5c 60%, #2e5f8a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        position: 'relative',
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          bgcolor: 'rgba(200,168,75,0.06)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -80,
          left: -80,
          width: 400,
          height: 400,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.04)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Back to home */}
        <Button
          component={Link}
          href="/"
          startIcon={<ArrowBackIcon />}
          sx={{ color: 'rgba(255,255,255,0.7)', mb: 3, '&:hover': { color: 'white' }, fontWeight: 500 }}
        >
          Back to Home
        </Button>

        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
          }}
        >
          {/* Card header */}
          <Box
            sx={{
              bgcolor: currentRole.color,
              px: 4,
              py: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              transition: 'background-color 0.3s',
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                bgcolor: 'rgba(255,255,255,0.15)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SchoolIcon sx={{ color: 'white', fontSize: 26 }} />
            </Box>
            <Box>
              <Typography variant="h5" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.2 }}>
                SIP Digital System
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                Ministry of Education, Kenya
              </Typography>
            </Box>
          </Box>

          <Box sx={{ px: { xs: 3, sm: 4 }, py: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, color: 'text.primary' }}>
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Sign in to access your dashboard
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleLogin}>
              {/* Role Selector */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel id="role-label">Select Your Role</InputLabel>
                <Select
                  labelId="role-label"
                  value={role}
                  label="Select Your Role"
                  onChange={(e) => {
                    setRole(e.target.value as Role);
                    setEmail('');
                    setPassword('');
                    setError('');
                  }}
                  startAdornment={
                    <InputAdornment position="start">
                      <PersonIcon sx={{ color: currentRole.color, fontSize: 20 }} />
                    </InputAdornment>
                  }
                >
                  {(Object.entries(roleConfig) as [Role, typeof roleConfig[Role]][]).map(([key, val]) => (
                    <MenuItem key={key} value={key}>
                      {val.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Email */}
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sx={{ mb: 2.5 }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              {/* Password */}
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                sx={{ mb: 1 }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
                <Typography
                  variant="caption"
                  sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                >
                  Forgot password?
                </Typography>
              </Box>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={<LoginIcon />}
                sx={{
                  bgcolor: currentRole.color,
                  '&:hover': { bgcolor: currentRole.color, filter: 'brightness(0.9)' },
                  fontWeight: 700,
                  py: 1.5,
                  fontSize: '1rem',
                  mb: 2,
                  transition: 'background-color 0.3s',
                }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <Divider sx={{ my: 2 }}>
              <Typography variant="caption" color="text.disabled">
                Demo Credentials
              </Typography>
            </Divider>

            <Box
              sx={{
                bgcolor: 'grey.50',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                p: 2,
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                Use demo credentials for the selected role:
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1.5 }}>
                <Chip
                  label={`Email: ${demoCredentials[role].email}`}
                  size="small"
                  sx={{ bgcolor: 'white', fontSize: '0.75rem', fontFamily: 'monospace' }}
                />
                <Chip
                  label={`Password: ${demoCredentials[role].password}`}
                  size="small"
                  sx={{ bgcolor: 'white', fontSize: '0.75rem', fontFamily: 'monospace' }}
                />
              </Box>
              <Button
                size="small"
                variant="outlined"
                onClick={handleDemoFill}
                sx={{ fontSize: '0.78rem', borderColor: currentRole.color, color: currentRole.color }}
              >
                Auto-fill Demo Credentials
              </Button>
            </Box>
          </Box>
        </Paper>

        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', display: 'block', textAlign: 'center', mt: 3 }}>
          Unauthorized access is subject to disciplinary and legal action.
        </Typography>
      </Container>
    </Box>
  );
}
