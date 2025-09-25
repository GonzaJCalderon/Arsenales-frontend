import { useEffect, useState } from 'react';

export interface Usuario {
  id: number;
  username: string;
  nombres: string;
  apellidos: string;
  rol: string;
}

export function useUsuarioActual() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulación de delay de carga
    setTimeout(() => {
      setUsuario({
        id: 1,
        username: 'gcalderon',
        nombres: 'Gonzalo',
        apellidos: 'Calderón',
        rol: 'ADMIN',
      });
      setLoading(false);
    }, 800);
  }, []);

  return { usuario, loading };
}
