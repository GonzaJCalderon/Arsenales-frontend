'use client';

import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Grid,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  TableContainer,
  Paper,
  IconButton,
  Switch,
  FormControlLabel,
  TablePagination,
  Divider,
} from '@mui/material';
import { Delete, BarChart } from '@mui/icons-material';
import { ChangeEvent, useState } from 'react';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

export default function InformesArsenales() {
  const [mostrarEliminados, setMostrarEliminados] = useState(false);
  const [filtro, setFiltro] = useState({
    desde: '',
    hasta: '',
  });

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Simulación de datos
  const data = [
    {
      id: 1,
      tipo: 'PISTOLA',
      serie: '976521',
      estado: 'SECUESTRO',
      observaciones: 'PISTOLA BERSA 9MM, datos importados...',
      fecha: '2012-11-28 13:23:29',
      usuario: 'PATXI',
    },
    {
      id: 2,
      tipo: 'CHALECO',
      serie: '0014597',
      estado: 'PARA ASIGNAR',
      observaciones: '',
      fecha: '2023-11-17 15:36:48',
      usuario: 'NICO.SUAR',
    },
  ];

  const handleChangePage = (_event: unknown, newPage: number) => setPage(newPage);

  const handleChangeRowsPerPage = (event: ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box
      sx={{
        backgroundColor: '#F8FAFC',
        minHeight: '100vh',
        py: 4,
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      <Container maxWidth="xl">
        {/* ENCABEZADO */}
        <Paper
          elevation={3}
          sx={{
            background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
            color: 'white',
            p: 3,
            mb: 4,
            display: 'flex',
            alignItems: 'center',
            borderRadius: 3,
          }}
        >
          <BarChart sx={{ fontSize: 40, mr: 2 }} />
          <Box>
            <Typography variant="h5" fontWeight={600}>
              Registros e Informes
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Consulta y exportación de registros
            </Typography>
          </Box>
        </Paper>

        {/* FILTROS */}
        <Paper
          elevation={2}
          sx={{
            p: 3,
            mb: 3,
            borderRadius: 3,
            border: '1px solid #E2E8F0',
            backgroundColor: 'white',
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={3}>
              <TextField
                label="Desde"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={filtro.desde}
                onChange={(e) => setFiltro({ ...filtro, desde: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                label="Hasta"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={filtro.hasta}
                onChange={(e) => setFiltro({ ...filtro, hasta: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => console.log('Filtrar fechas')}
                sx={{
                  height: '100%',
                  fontWeight: 600,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontFamily: 'Poppins, sans-serif',
                  backgroundColor: '#2563EB',
                  '&:hover': { backgroundColor: '#1E40AF' },
                }}
              >
                Filtrar por fechas
              </Button>
            </Grid>
            <Grid item xs={12} sm={3}>
              <FormControlLabel
                control={
                  <Switch
                    checked={mostrarEliminados}
                    onChange={() => setMostrarEliminados(!mostrarEliminados)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#2563EB',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#2563EB',
                      },
                    }}
                  />
                }
                label="Mostrar eliminados"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: 14,
                  color: '#1E293B',
                }}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* BOTONES DE ACCIÓN */}
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item>
            <Button
              variant="outlined"
              sx={{
                borderColor: '#2563EB',
                color: '#2563EB',
                fontWeight: 600,
                borderRadius: 2,
                textTransform: 'none',
                '&:hover': { backgroundColor: '#2563EB', color: 'white' },
              }}
            >
              Chalecos
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="outlined"
              sx={{
                borderColor: '#059669',
                color: '#059669',
                fontWeight: 600,
                borderRadius: 2,
                textTransform: 'none',
                '&:hover': { backgroundColor: '#059669', color: 'white' },
              }}
            >
              Armas
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="outlined"
              sx={{
                borderColor: '#64748B',
                color: '#64748B',
                fontWeight: 600,
                borderRadius: 2,
                textTransform: 'none',
                '&:hover': { backgroundColor: '#64748B', color: 'white' },
              }}
            >
              PDF
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="outlined"
              sx={{
                borderColor: '#16A34A',
                color: '#16A34A',
                fontWeight: 600,
                borderRadius: 2,
                textTransform: 'none',
                '&:hover': { backgroundColor: '#16A34A', color: 'white' },
              }}
            >
              Excel
            </Button>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 2 }} />

        {/* TABLA */}
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            border: '1px solid #E2E8F0',
            overflow: 'hidden',
          }}
        >
          <Table size="small">
            <TableHead sx={{ backgroundColor: '#F1F5F9' }}>
              <TableRow>
                <TableCell><strong>Elemento / Tipo</strong></TableCell>
                <TableCell><strong>Serie / N° fabril</strong></TableCell>
                <TableCell><strong>Estado</strong></TableCell>
                <TableCell><strong>Observaciones</strong></TableCell>
                <TableCell><strong>Fecha / Hora</strong></TableCell>
                <TableCell><strong>Usuario</strong></TableCell>
                <TableCell align="center"><strong>Acciones</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => (
                  <TableRow
                    key={row.id}
                    sx={{
                      '&:hover': { backgroundColor: '#F9FAFB' },
                      transition: 'background 0.2s ease',
                    }}
                  >
                    <TableCell>{row.tipo}</TableCell>
                    <TableCell>{row.serie}</TableCell>
                    <TableCell>{row.estado}</TableCell>
                    <TableCell>{row.observaciones || '-'}</TableCell>
                    <TableCell>{row.fecha}</TableCell>
                    <TableCell>{row.usuario}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="error"
                        sx={{
                          backgroundColor: '#FEE2E2',
                          '&:hover': { backgroundColor: '#FCA5A5' },
                        }}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* PAGINACIÓN */}
        <TablePagination
          component="div"
          count={data.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Filas por página:"
          sx={{
            mt: 2,
            fontFamily: 'Poppins, sans-serif',
            '.MuiTablePagination-actions button': {
              color: '#2563EB',
            },
          }}
        />
      </Container>
    </Box>
  );
}
