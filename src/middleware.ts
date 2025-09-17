import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token');

  const protectedRoutes = [
    '/menu',
    '/efectivos',
    '/dependencias',
    '/ley-9107',
    '/tramites',
    '/armas',
    '/chalecos',
    '/esposas',
    '/asignaciones',
    '/informes',
    '/devoluciones',
    '/unificar',
    '/duplicadas',
  ];

  if (protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route))) {
    if (!token || token.value !== 'validtoken') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}
