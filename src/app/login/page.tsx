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
  Alert,
  Divider,
  Chip,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LoginIcon from '@mui/icons-material/Login';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// Simulated user database — in production this lives in the backend.
// The role is resolved server-side; the client only sends email + password.
const userDatabase: Record<string, { password: string; dashboard: string; role: string }> = {
  'school@demo.ke':  { password: 'school123', dashboard: '/dashboard/school', role: 'Head of Institution' },
  'scde@demo.ke':    { password: 'scde123',   dashboard: '/dashboard/scde',   role: 'Sub-County Director' },
  'cde@demo.ke':     { password: 'cde123',    dashboard: '/dashboard/cde',    role: 'County Director' },
  'hq@demo.ke':      { password: 'hq123',     dashboard: '/dashboard/hq',     role: 'PCU / HQ Officer' },
  'admin@demo.ke':   { password: 'admin123',  dashboard: '/dashboard/admin',  role: 'System Administrator' },
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network / backend auth delay
    await new Promise((r) => setTimeout(r, 700));

    const user = userDatabase[email.toLowerCase().trim()];

    if (user && user.password === password) {
      // Role resolved automatically — redirect to the correct dashboard
      router.push(user.dashboard);
    } else {
      setError('Invalid email or password. Please check your credentials and try again.');
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(150deg, #0d2a3f 0%, #1a5f8a 50%, #3FA8E0 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 500,
          height: 500,
          borderRadius: '50%',
          bgcolor: 'rgba(63,168,224,0.1)',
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

      <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Back link */}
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
            boxShadow: '0 24px 64px rgba(0,0,0,0.45)',
          }}
        >
          {/* Card header band */}
          <Box
            sx={{
              bgcolor: '#1a5f8a',
              px: 4,
              py: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                bgcolor: '#3FA8E0',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <SchoolIcon sx={{ color: 'white', fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.2 }}>
                SIP Digital System
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                Ministry of Education, Kenya
              </Typography>
            </Box>
          </Box>

          {/* Form body */}
          <Box sx={{ px: { xs: 3, sm: 4 }, py: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5, color: 'text.primary' }}>
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Enter your credentials to access your dashboard
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleLogin}>
              {/* Email */}
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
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
                autoComplete="current-password"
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
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3, mt: 0.5 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#3FA8E0',
                    cursor: 'pointer',
                    fontWeight: 600,
                    '&:hover': { textDecoration: 'underline' },
                  }}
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
                  bgcolor: '#3FA8E0',
                  '&:hover': { bgcolor: '#72bfe8' },
                  '&:disabled': { bgcolor: 'grey.300' },
                  fontWeight: 700,
                  py: 1.5,
                  fontSize: '1rem',
                  boxShadow: '0 4px 16px rgba(63,168,224,0.4)',
                }}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </Button>
            </form>

            <Divider sx={{ my: 3 }}>
              <Typography variant="caption" color="text.disabled">
                Demo accounts
              </Typography>
            </Divider>

            {/* Demo hint — read-only, no role selection */}
            <Box
              sx={{
                bgcolor: 'grey.50',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                p: 2,
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5, fontWeight: 600 }}>
                Try a demo account (email → password):
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                {Object.entries(userDatabase).map(([email, { role }]) => (
                  <Box
                    key={email}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1,
                      cursor: 'pointer',
                      borderRadius: 1.5,
                      px: 1.5,
                      py: 0.75,
                      transition: 'background 0.15s',
                      '&:hover': { bgcolor: 'rgba(63,168,224,0.08)' },
                    }}
                    onClick={() => {
                      setEmail(email);
                      setPassword(userDatabase[email].password);
                      setError('');
                    }}
                  >
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', color: 'text.primary', fontWeight: 600 }}>
                      {email}
                    </Typography>
                    <Chip
                      label={role}
                      size="small"
                      sx={{ fontSize: '0.68rem', height: 20, bgcolor: 'rgba(63,168,224,0.12)', color: '#1a5f8a', fontWeight: 600 }}
                    />
                  </Box>
                ))}
              </Box>
              <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1.5 }}>
                Click any row to auto-fill credentials.
              </Typography>
            </Box>
          </Box>
        </Paper>

        <Typography
          variant="caption"
          sx={{ color: 'rgba(255,255,255,0.35)', display: 'block', textAlign: 'center', mt: 3 }}
        >
          Unauthorized access is subject to disciplinary and legal action.
        </Typography>
      </Container>
    </Box>
  );
}
