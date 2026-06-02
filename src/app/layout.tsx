import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'User Manager — Gestión de Usuarios',
  description: 'Aplicación de gestión de usuarios con autenticación, roles y administración completa.',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
