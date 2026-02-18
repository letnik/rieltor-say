import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Роути, що потребують авторизації
const protectedRoutes = [
  '/profile',
  '/profile/settings',
  '/profile/favorites',
  '/favorites',
  '/add-listing',
  '/messages',
  '/analytics',
];

// Роути авторизації
const authRoutes = ['/login', '/register'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Перевіряємо чи це захищений роут
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  // Перевіряємо чи це роут авторизації
  const isAuthRoute = authRoutes.some(route => 
    pathname.startsWith(route)
  );

  // Отримуємо токен з cookies або headers
  const token = request.cookies.get('authToken')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '');

  // Додаємо логування для діагностики
  console.log('Middleware: Processing request:', {
    pathname,
    isProtectedRoute,
    isAuthRoute,
    hasToken: !!token,
    tokenLength: token?.length,
    cookies: request.cookies.getAll().reduce((acc, cookie) => {
      acc[cookie.name] = cookie.value;
      return acc;
    }, {} as Record<string, string>),
    headers: Object.fromEntries(request.headers.entries())
  });

  // Якщо це захищений роут і немає токена
  if (isProtectedRoute && !token) {
    console.log('Middleware: Redirecting to login (protected route without token)');
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Якщо це роут авторизації і є токен (користувач вже авторизований)
  if (isAuthRoute && token) {
    const redirectTo = request.nextUrl.searchParams.get('redirect') || '/';
    console.log('Middleware: Redirecting authenticated user from auth route to:', redirectTo);
    return NextResponse.redirect(new URL(redirectTo, request.url));
  }

  console.log('Middleware: Allowing request to continue');
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}; 