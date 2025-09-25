'use client';
import { useRouter } from 'next/navigation'; // ✅ IMPORTANTE
import { useUsuarioActual } from '@/hooks/useUsuarios';


import Image from 'next/image';
import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
  Container,
  CssBaseline,
  IconButton,
  Avatar,
} from '@mui/material';
import {
  Security,
  Business,
  Gavel,
  Description,
  LocalPolice,
  Shield,
  Assignment,
  PersonSearch,
  Info,
  Restore,
  Merge,
  ContentCopy,
  ExitToApp,
   ManageAccounts,
} from '@mui/icons-material';
import { useState } from 'react';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

export default function ArsenalesMenu() {
  const router = useRouter(); // ✅ ahora podés navegar

  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const { usuario, loading } = useUsuarioActual();

  const menuItems = [
    { id: 1, title: 'EFECTIVOS POLICIALES', icon: Security, color: '#4F46E5', href: '/arsenales/efectivos' },
    { id: 2, title: 'DEPENDENCIAS', icon: Business, color: '#059669', href: '/arsenales/dependencias' },
    { id: 3, title: 'LEY 9107/18', icon: Gavel, color: '#DC2626', href: '/arsenales/ley-9107' },
    { id: 4, title: 'GUÍA DE TRÁMITES', icon: Description, color: '#7C3AED', href: '/arsenales/tramites' },
    { id: 5, title: 'ARMAS', icon: LocalPolice, color: '#EA580C', href: '/arsenales/armas' },
    { id: 6, title: 'CHALECOS ANTIBALAS', icon: Shield, color: '#0891B2', href: '/arsenales/chalecos' },
    { id: 7, title: 'JUEGOS DE ESPOSAS', icon: PersonSearch, color: '#BE185D', href: '/arsenales/esposas' },
    { id: 8, title: 'ASIGNACIONES', icon: Assignment, color: '#059669', href: '/arsenales/asignaciones' },
    { id: 9, title: 'INFORMES', icon: Info, color: '#4F46E5', href: '/arsenales/informes' },
    { id: 10, title: 'DEVOLUCIONES', icon: Restore, color: '#DC2626', href: '/arsenales/devoluciones' },
    // { id: 11, title: 'UNIFICAR DEPENDENCIAS', icon: Merge, color: '#7C3AED', href: '/arsenales/unificar' },
    // { id: 12, title: 'ARMAS DUPLICADAS', icon: ContentCopy, color: '#EA580C', href: '/arsenales/duplicadas' },
    {
  id: 13,
  title: 'LISTADO DE C.U.P.I.s',
  icon: Description, // podés usar otro ícono si querés
  color: '#16A34A', // verde (puede cambiarse)
  href: '/arsenales/cupis',
},
{
  id: 14,
  title: 'USUARIOS DEL SISTEMA',
  icon: Security, // podés usar otro icono si querés, por ejemplo: ManageAccounts
  color: '#F59E0B', // un amarillo suave, podés cambiarlo
  href: '/arsenales/usuarios',
},

 {
    id: 15,
    title: 'MI PERFIL', // 👈 NUEVO
    icon: ManageAccounts,
    color: '#2563EB', // Azul
    href: '/arsenales/usuarios/perfil', // redirige a la página del perfil
  },
  ];

const handleCardClick = (href: string) => {
  router.push(href); // ✅ descomentado y funcional
};


const handleLogout = () => {
  // 1️⃣ Elimina la cookie del token
  document.cookie = 'token=; path=/; max-age=0';

  // 2️⃣ Limpia cualquier información guardada del usuario
  localStorage.removeItem('user');

  // 3️⃣ Redirige al login
  router.push('/arsenales/login');
};


  return (
    <>
     
      <Box
        sx={{
          minHeight: '100vh',
          background: '#F8FAFC',
          position: 'relative',
        }}
      >
        {/* Header simplificado */}
        <Box
          sx={{
            background: 'white',
            borderBottom: '1px solid #E2E8F0',
            py: 3,
            position: 'sticky',
            top: 0,
            zIndex: 10,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <Container maxWidth="xl">
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              {/* Logo y título */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    background: '#4F46E5',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Image
                    src="/logo-png-sin-fondo.png"
                    alt="Logo"
                    width={35}
                    height={35}
                    style={{ objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
                  />
                </Box>
                
                <Box>
                  <Typography
                    sx={{
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      fontSize: 18,
                      color: '#1E293B',
                      lineHeight: 1.2,
                    }}
                  >
                    División Arsenales
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 400,
                      fontSize: 14,
                      color: '#64748B',
                    }}
                  >
                    Sistema Informático
                  </Typography>
                </Box>
              </Box>

            {/* Usuario */}
<Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
  {/* Bloque clickeable para ir al perfil */}
  <Box
    onClick={() => router.push('/arsenales/usuarios/perfil')}
    sx={{
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      background: '#F8FAFC',
      borderRadius: 2,
      px: 2,
      py: 1,
      border: '1px solid #E2E8F0',
      cursor: 'pointer',
      transition: 'background 0.2s ease',
      '&:hover': {
        background: '#E2E8F0',
      },
    }}
  >
    <Avatar
      sx={{
        width: 32,
        height: 32,
        bgcolor: '#4F46E5',
        color: 'white',
        fontWeight: 600,
        fontSize: 12,
      }}
    >
      {usuario ? usuario.nombres[0] + usuario.apellidos[0] : 'U'}
    </Avatar>

    <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
      <Typography sx={{ fontWeight: 600, fontSize: 13, color: '#1E293B' }}>
        {loading ? 'Cargando...' : usuario?.username?.toUpperCase() || 'Sin usuario'}
      </Typography>
    </Box>
  </Box>

  {/* Botón de cerrar sesión */}
 <IconButton
  onClick={handleLogout} // 👈 Ahora dispara la función correctamente
  sx={{
    bgcolor: '#FEF2F2',
    color: '#DC2626',
    border: '1px solid #FECACA',
    width: 40,
    height: 40,
    '&:hover': {
      bgcolor: '#FEE2E2',
    },
  }}
>
  <ExitToApp sx={{ fontSize: 18 }} />
</IconButton>

</Box>

            </Box>
          </Container>
        </Box>

        {/* Menú principal */}
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* Título */}
          <Box sx={{ mb: 4 }}>
            <Typography
              sx={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                fontSize: { xs: 24, sm: 28 },
                color: '#0F172A',
                mb: 1,
              }}
            >
              Menú Principal
            </Typography>
            <Typography
              sx={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 400,
                fontSize: 16,
                color: '#64748B',
              }}
            >
              Selecciona una opción para continuar
            </Typography>
          </Box>

          {/* Grid de cards */}
          <Grid container spacing={3}>
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
                  <Paper
                    elevation={0}
                    onMouseEnter={() => setHoveredCard(item.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={() => handleCardClick(item.href)}
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      cursor: 'pointer',
                      height: 180,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      textAlign: 'center',
                      background: 'white',
                      border: '1px solid #E2E8F0',
                      position: 'relative',
                      overflow: 'hidden',
                      transform: hoveredCard === item.id ? 'translateY(-4px)' : 'translateY(0)',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: hoveredCard === item.id 
                        ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                        : '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 4,
                        background: item.color,
                        opacity: hoveredCard === item.id ? 1 : 0,
                        transition: 'opacity 0.3s ease',
                      },
                    }}
                  >
                    {/* Ícono */}
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 2,
                        background: hoveredCard === item.id 
                          ? item.color
                          : `${item.color}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <IconComponent
                        sx={{
                          fontSize: 32,
                          color: hoveredCard === item.id ? 'white' : item.color,
                          transition: 'all 0.3s ease',
                        }}
                      />
                    </Box>
                    
                    {/* Título */}
                    <Typography
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: 600,
                        fontSize: 14,
                        color: '#1E293B',
                        letterSpacing: 0.3,
                        lineHeight: 1.3,
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
    </>
  );
}