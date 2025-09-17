// src/app/layout.tsx
import type { ReactNode } from 'react';
import ThemeRegistry from '@/theme/ThemeRegistry';

export const metadata = {
  title: 'División Arsenales',
  description: 'Sistema Informático de Arsenales',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        {/* 👇 Tag necesario para MUI */}
        <meta name="emotion-insertion-point" content="" />
      </head>
      <body>
        <ThemeRegistry>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
