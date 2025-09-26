'use client';

import {
  Box, Typography, Paper, Avatar, Button, Chip, Grid, Card, CardContent,
  Skeleton, Alert, TextField, Stack, Snackbar, CircularProgress, ChipProps
} from '@mui/material';
import {
  Edit as EditIcon,
  Person as PersonIcon,
  Badge as BadgeIcon,
  Security as SecurityIcon,
  VerifiedUser as VerifiedIcon,
  Save as SaveIcon,
  Close as CloseIcon,
} from '@mui/icons-material';

import { useUsuarioActual } from '@/hooks/useUsuarios';
import { usuarioService } from '@/services/usuarioService';
import { useEffect, useState, useMemo } from 'react';

export default function PerfilUsuarioPage() {
  const { usuario: usuarioHook, loading } = useUsuarioActual();
  const [usuario, setUsuario] = useState(usuarioHook);

  // Campos editables
  const [editUsername, setEditUsername] = useState(false);
  const [username, setUsername] = useState('');

  // Cambio de contraseña
  const [editPassword, setEditPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [savingUsername, setSavingUsername] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [snack, setSnack] = useState<{ open: boolean; type: 'success' | 'error' | 'warning' | 'info'; msg: string }>({
    open: false, type: 'info', msg: ''
  });

  const userId = useMemo(() => usuarioHook?.id, [usuarioHook]);

  useEffect(() => {
    if (usuarioHook) {
      setUsuario(usuarioHook);
      setUsername(usuarioHook.username);
    }
  }, [usuarioHook]);

  const getRolColor = (rol: string | undefined): ChipProps['color'] => {
    switch (rol?.toLowerCase()) {
      case 'admin':
        return 'error';
      case 'supervisor':
        return 'warning';
      case 'usuario':
        return 'info';
      default:
        return 'default';
    }
  };

  const getInitials = (nombres: string | undefined, apellidos: string | undefined) => {
    if (!nombres || !apellidos) return 'U';
    return `${nombres[0]}${apellidos[0]}`.toUpperCase();
  };

  /** ========================
   * GUARDAR USERNAME
   * ======================== */
  const handleSaveUsername = async () => {
    if (!userId) return;

    if (!username.trim()) {
      setSnack({ open: true, type: 'warning', msg: 'El nombre de usuario no puede estar vacío.' });
      return;
    }

    try {
      setSavingUsername(true);
      const updated = await usuarioService.updateUsuario(userId, { username: username.trim() });
      setUsuario((prev) => (prev ? { ...prev, username: updated.username } : prev));
      setSnack({ open: true, type: 'success', msg: 'Usuario actualizado correctamente.' });
      setEditUsername(false);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo actualizar el usuario.';
      setSnack({ open: true, type: 'error', msg: message });
    } finally {
      setSavingUsername(false);
    }
  };

  /** ========================
   * GUARDAR CONTRASEÑA
   * ======================== */
  const handleSavePassword = async () => {
    if (!userId) return;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setSnack({ open: true, type: 'warning', msg: 'Completá todos los campos de contraseña.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setSnack({ open: true, type: 'warning', msg: 'La confirmación no coincide.' });
      return;
    }
    if (newPassword.length < 8) {
      setSnack({ open: true, type: 'warning', msg: 'La nueva contraseña debe tener al menos 8 caracteres.' });
      return;
    }

    try {
      setSavingPassword(true);
      await usuarioService.changePassword(userId, { currentPassword, newPassword });
      setSnack({ open: true, type: 'success', msg: 'Contraseña actualizada correctamente.' });
      setEditPassword(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo actualizar la contraseña.';
      setSnack({ open: true, type: 'error', msg: message });
    } finally {
      setSavingPassword(false);
    }
  };

  /** ========================
   * LOADING
   * ======================== */
  if (loading && !usuario) {
    return (
      <Box sx={{ p: 4 }}>
        <Paper sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
          <Skeleton variant="circular" width={80} height={80} sx={{ mb: 2 }} />
          <Skeleton variant="text" width="60%" height={40} />
          <Skeleton variant="rectangular" height={200} sx={{ mt: 3 }} />
        </Paper>
      </Box>
    );
  }

  if (!usuario) {
    return (
      <Box sx={{ p: 4 }}>
        <Paper sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
          <Alert severity="warning">Usuario no encontrado. Inicia sesión nuevamente.</Alert>
        </Paper>
      </Box>
    );
  }

  /** ========================
   * UI PRINCIPAL
   * ======================== */
  return (
    <Box sx={{ p: 4 }}>
      <Paper
        sx={{
          maxWidth: 800,
          mx: 'auto',
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}
      >
        {/* HEADER CON GRADIENTE */}
        <Box
          sx={{
            background: 'linear-gradient(135deg, #4F46E5 0%, #3B82F6 100%)',
            color: 'white',
            p: 4,
            position: 'relative',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', position: 'relative', zIndex: 1 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontSize: '1.8rem',
                fontWeight: 'bold',
                mr: 3,
                border: '3px solid rgba(255,255,255,0.3)',
                backdropFilter: 'blur(10px)',
              }}
            >
              {getInitials(usuario.nombres, usuario.apellidos)}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight="bold" sx={{ mb: 1 }}>
                {usuario.nombres} {usuario.apellidos}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                <Chip
                  label={usuario.rol}
                  color={getRolColor(usuario.rol)}
                  size="small"
                  sx={{
                    fontWeight: 'bold',
                    bgcolor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    '& .MuiChip-label': { color: 'white' },
                  }}
                  icon={<BadgeIcon sx={{ color: 'white !important' }} />}
                />
                <Chip
                  label="Activo"
                  size="small"
                  sx={{
                    bgcolor: 'rgba(76, 175, 80, 0.2)',
                    color: 'white',
                    '& .MuiChip-label': { color: 'white' },
                  }}
                  icon={<VerifiedIcon sx={{ color: 'white !important' }} />}
                />
              </Box>
              <Typography variant="body1" sx={{ opacity: 0.9 }}>
                @{usuario.username}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* CONTENIDO */}
        <Box sx={{ p: 4 }}>
          <Grid container spacing={3}>
            {/* Username editable */}
            <Grid item xs={12}>
              <Card sx={{ borderRadius: 2, border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <PersonIcon sx={{ color: 'primary.main' }} />
                    <Typography variant="h6" fontWeight="bold">Nombre de usuario</Typography>
                  </Box>

                  {!editUsername ? (
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography>{usuario.username}</Typography>
                      <Button size="small" startIcon={<EditIcon />} onClick={() => setEditUsername(true)}>Editar</Button>
                    </Box>
                  ) : (
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} mt={1}>
                      <TextField
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        fullWidth
                        placeholder="Usuario"
                      />
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={savingUsername ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                          disabled={savingUsername}
                          onClick={handleSaveUsername}
                        >
                          {savingUsername ? 'Guardando...' : 'Guardar'}
                        </Button>
                        <Button
                          variant="outlined"
                          color="inherit"
                          startIcon={<CloseIcon />}
                          disabled={savingUsername}
                          onClick={() => {
                            setEditUsername(false);
                            setUsername(usuario.username);
                          }}
                        >
                          Cancelar
                        </Button>
                      </Stack>
                    </Stack>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Cambio de contraseña */}
            <Grid item xs={12}>
              <Card sx={{ borderRadius: 2, border: '1px solid', borderColor: 'grey.200' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <SecurityIcon sx={{ color: 'primary.main' }} />
                    <Typography variant="h6" fontWeight="bold">Contraseña</Typography>
                  </Box>

                  {!editPassword ? (
                    <Box display="flex" alignItems="center" justifyContent="space-between">
                      <Typography color="text.secondary">********</Typography>
                      <Button variant="outlined" startIcon={<EditIcon />} onClick={() => setEditPassword(true)}>
                        Cambiar
                      </Button>
                    </Box>
                  ) : (
                    <>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={4}>
                          <TextField
                            label="Contraseña actual"
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <TextField
                            label="Nueva contraseña"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <TextField
                            label="Confirmar nueva"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            fullWidth
                          />
                        </Grid>
                      </Grid>
                      <Stack direction="row" spacing={1} mt={2} justifyContent="flex-end">
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={savingPassword ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                          disabled={savingPassword}
                          onClick={handleSavePassword}
                        >
                          {savingPassword ? 'Guardando...' : 'Guardar'}
                        </Button>
                        <Button
                          variant="outlined"
                          color="inherit"
                          startIcon={<CloseIcon />}
                          disabled={savingPassword}
                          onClick={() => setEditPassword(false)}
                        >
                          Cancelar
                        </Button>
                      </Stack>
                    </>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Snackbar para feedback */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snack.type} onClose={() => setSnack(s => ({ ...s, open: false }))}>
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
