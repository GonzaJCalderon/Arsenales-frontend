'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Dashboard,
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
  Logout,
  Person,
} from '@mui/icons-material';

export default function StyledSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const router = useRouter();

  /** Opciones de menú */
  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, href: '/menu' },
    { text: 'Efectivos Policiales', icon: <Security />, href: '/arsenales/efectivos' },
    { text: 'Dependencias', icon: <Business />, href: '/arsenales/dependencias' },
    { text: 'Ley 9107/18', icon: <Gavel />, href: '/arsenales/ley-9107' },
    { text: 'Guía de Trámites', icon: <Description />, href: '/arsenales/tramites' },
    { text: 'Armas', icon: <LocalPolice />, href: '/arsenales/armas' },
    { text: 'Chalecos Antibalas', icon: <Shield />, href: '/arsenales/chalecos' },
    { text: 'Juegos de Esposas', icon: <PersonSearch />, href: '/arsenales/esposas' },
    { text: 'Asignaciones', icon: <Assignment />, href: '/arsenales/asignaciones' },
    { text: 'Informes', icon: <Info />, href: '/arsenales/informes' },
    { text: 'Devoluciones', icon: <Restore />, href: '/arsenales/devoluciones' },
    { text: 'Unificar Dependencias', icon: <Merge />, href: '/arsenales/unificar' },
    { text: 'Armas Duplicadas', icon: <ContentCopy />, href: '/arsenales/duplicadas' },
  ];

  /** Logout */
  const handleLogout = () => {
    document.cookie = 'token=; path=/; max-age=0';
    router.push('/');
  };

  return (
    <Box
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      sx={{
        width: isExpanded ? 260 : 80,
        height: '100vh',
        background: 'linear-gradient(180deg, #2563EB 0%, #1E40AF 100%)',
        boxShadow: '2px 0 8px rgba(0,0,0,0.12)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: 0,
        overflowY: 'auto',
        transition: 'width 0.3s ease',
        zIndex: 1200,

        /* Scrollbar estético */
        '&::-webkit-scrollbar': {
          width: '6px',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: 'rgba(255,255,255,0.3)',
          borderRadius: '10px',
        },
        '&::-webkit-scrollbar-thumb:hover': {
          backgroundColor: 'rgba(255,255,255,0.5)',
        },
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: isExpanded ? 'flex-start' : 'center',
          transition: 'all 0.3s ease',
        }}
      >
        <Avatar
          sx={{
            width: isExpanded ? 56 : 40,
            height: isExpanded ? 56 : 40,
            bgcolor: '#F8FAFC',
            color: '#2563EB',
            fontWeight: 600,
            mb: 1.5,
            transition: 'all 0.3s ease',
          }}
        >
          <Person />
        </Avatar>

        {isExpanded && (
          <Box>
            <Typography variant="h6" fontWeight={700} sx={{ color: '#fff', lineHeight: 1 }}>
              Admin Usuario
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 12 }}
            >
              Administrador
            </Typography>
          </Box>
        )}
      </Box>

      <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.3)', mx: 2, mb: 1 }} />

      {/* MENÚ PRINCIPAL */}
      <List sx={{ flexGrow: 1, px: isExpanded ? 1 : 0 }}>
        {menuItems.map((item) => (
          <Tooltip
            key={item.text}
            title={!isExpanded ? item.text : ''}
            placement="right"
          >
            <ListItemButton
              onClick={() => router.push(item.href)}
              sx={{
                borderRadius: 2,
                my: 0.5,
                px: isExpanded ? 2 : 1,
                py: 1.3,
                color: '#fff',
                justifyContent: isExpanded ? 'flex-start' : 'center',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.15)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: '#fff',
                  minWidth: isExpanded ? 40 : 0,
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                }}
              >
                {item.icon}
              </ListItemIcon>
              {isExpanded && (
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                />
              )}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>

      <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.3)', mx: 2, my: 1 }} />

      {/* LOGOUT */}
      <Tooltip title={!isExpanded ? 'Cerrar Sesión' : ''} placement="right">
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            mx: 1,
            mb: 2,
            py: 1.3,
            justifyContent: isExpanded ? 'flex-start' : 'center',
            color: '#FCA5A5',
            '&:hover': {
              backgroundColor: 'rgba(239,68,68,0.2)',
            },
          }}
        >
          <ListItemIcon
            sx={{
              color: '#FCA5A5',
              minWidth: isExpanded ? 40 : 0,
              justifyContent: 'center',
            }}
          >
            <Logout />
          </ListItemIcon>
          {isExpanded && (
            <ListItemText
              primary="Cerrar Sesión"
              primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
            />
          )}
        </ListItemButton>
      </Tooltip>
    </Box>
  );
}
