'use client';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Checkbox,
  Link,
  CssBaseline,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import LoginIcon from '@mui/icons-material/Login';
import { useState } from 'react';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';

// ✅ ESTE ES EL ÚNICO COMPONENTE PRINCIPAL
export default function ArsenalesLogin() {
  const router = useRouter();

  const [form, setForm] = useState({ alias: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    // Simular login válido
    document.cookie = 'token=validtoken; path=/';
    router.push('/menu');
  };

  return (
    <>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#EFF2F7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, md: 4 },
        }}
      >
        <Box
          sx={{
            position: 'relative',
            width: { xs: 360, sm: 960 },
            height: { xs: 680, sm: 540 },
          }}
        >
          {/* PANEL AZUL DERECHA */}
          <Box
            sx={{
              position: 'absolute',
              right: { xs: '50%', sm: 24 },
              left: { xs: 24, sm: 'auto' },
              top: { xs: 300, sm: 0 },
              width: { xs: 'calc(100% - 48px)', sm: 560 },
              height: { xs: 340, sm: '100%' },
              borderRadius: 3,
              overflow: 'hidden',
              boxShadow: '0 22px 60px rgba(0,0,0,.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              textAlign: 'center',
              background:
                'radial-gradient(120% 90% at 80% 10%, rgba(255,255,255,.10) 0%, rgba(255,255,255,0) 60%), ' +
                'radial-gradient(80% 80% at 0% 100%, rgba(255,255,255,.08) 0%, rgba(255,255,255,0) 60%), ' +
                'linear-gradient(135deg,#0b39ff 0%, #1951ff 50%, #2e79ff 100%)',
            }}
          >
            <Box sx={{ mb: 4 }}>
              <Image
                src="/logo-png-sin-fondo.png"
                alt="Logo Mendoza"
                width={220}
                height={220}
                style={{ objectFit: 'contain' }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: 'Poppins, system-ui',
                fontWeight: 700,
                letterSpacing: 0.6,
                fontSize: { xs: 28, sm: 30 },
                mb: 2,
                textAlign: 'center',
                lineHeight: 1.2,
              }}
            >
              Sistema Informático
              <br />
              División Arsenales
            </Typography>
          </Box>

          {/* CARD BLANCA IZQUIERDA */}
          <Paper
            elevation={0}
            sx={{
              position: 'absolute',
              left: { xs: 24, sm: 24 },
              top: { xs: 75, sm: '50%' },
              transform: { xs: 'none', sm: 'translateY(-50%)' },
              width: { xs: 'calc(100% - 48px)', sm: 420 },
              borderRadius: 3,
              bgcolor: '#fff',
              p: { xs: 3, sm: 4 },
              boxShadow: '0 40px 70px rgba(0,0,0,.12), 0 2px 8px rgba(0,0,0,.06)',
              zIndex: 2,
            }}
          >
            <Typography
              align="center"
              sx={{
                fontFamily: 'Poppins, system-ui',
                fontWeight: 700,
                fontSize: { xs: 22, sm: 24 },
                color: '#2b3340',
                mb: 1,
                lineHeight: 1.2,
              }}
            >
              Iniciar Sesión
            </Typography>

            <Box
              sx={{
                height: 3,
                width: 120,
                bgcolor: '#2563EB',
                borderRadius: 2,
                mx: 'auto',
                my: 3,
              }}
            />

            <TextField
              fullWidth
              name="alias"
              placeholder="Usuario"
              value={form.alias}
              onChange={handleChange}
              variant="outlined"
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  height: 54,
                  borderRadius: 2,
                  bgcolor: '#F7FBFF',
                  '& fieldset': { borderColor: '#E6EBF2' },
                  '&:hover fieldset': { borderColor: '#2563EB' },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ color: '#2563eb' }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Contraseña"
              value={form.password}
              onChange={handleChange}
              variant="outlined"
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  height: 54,
                  borderRadius: 2,
                  bgcolor: '#F7FBFF',
                  '& fieldset': { borderColor: '#E6EBF2' },
                  '&:hover fieldset': { borderColor: '#2563EB' },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ color: '#2563eb' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
              }}
            >
              <FormControlLabel
                control={<Checkbox size="small" sx={{ color: '#2563EB' }} />}
                label={
                  <Typography sx={{ fontSize: 14, color: '#6D7480' }}>
                    Recordarme
                  </Typography>
                }
              />
              <Link
                href="#"
                underline="hover"
                sx={{ fontSize: 14, color: '#6D7480' }}
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </Box>

            <Button
              fullWidth
              onClick={handleSubmit}
              startIcon={<LoginIcon />}
              sx={{
                bgcolor: '#2563EB',
                color: '#fff',
                fontWeight: 700,
                textTransform: 'uppercase',
                height: 46,
                borderRadius: 2,
                boxShadow: '0 14px 24px rgba(37,99,235,.35)',
                '&:hover': { bgcolor: '#1E4FD9' },
              }}
            >
              Ingresar
            </Button>
          </Paper>
        </Box>
      </Box>
    </>
  );
}
