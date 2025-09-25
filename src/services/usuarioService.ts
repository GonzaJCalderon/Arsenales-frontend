export const usuarioService = {
  async updateUsuario(id: number, data: { username?: string }) {
    console.log('Simulando actualización de usuario:', id, data);

    return new Promise<{ id: number; username: string }>((resolve) => {
      setTimeout(() => {
        resolve({ id, username: data.username || 'usuario_demo' });
      }, 500);
    });
  },

  async changePassword(id: number, data: { currentPassword: string; newPassword: string }) {
    console.log('Simulando cambio de contraseña:', id, data);

    return new Promise<{ success: boolean }>((resolve, reject) => {
      setTimeout(() => {
        if (data.currentPassword === '123456') {
          resolve({ success: true });
        } else {
          reject(new Error('Contraseña actual incorrecta'));
        }
      }, 800);
    });
  },
};
