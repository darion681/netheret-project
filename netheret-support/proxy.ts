import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

type Role = 'tier1' | 'tier2' | 'tier3' | 'admin' | 'customer';

const ROLE_ACCESS: Record<string, Role[]> = {
  '/dashboard': ['tier1', 'tier2', 'tier3', 'admin'],
  '/tickets': ['tier1', 'tier2', 'tier3', 'admin'],
  '/support': ['customer', 'admin'],
  '/knowledge': ['tier1', 'tier2', 'tier3', 'admin', 'customer'],
  '/engineer': ['tier2', 'tier3', 'admin'],
  '/reports': ['admin'],
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const matchedRoute = Object.keys(ROLE_ACCESS).find(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (!matchedRoute) {
    return NextResponse.next();
  }

  const role = request.cookies.get('netheret_role')?.value as Role | undefined;

  if (!role) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const allowedRoles = ROLE_ACCESS[matchedRoute];
  if (!allowedRoles.includes(role)) {
    const fallbackPath = role === 'customer' ? '/tickets' : '/dashboard';
    return NextResponse.redirect(new URL(fallbackPath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/tickets/:path*',
    '/knowledge/:path*',
    '/engineer/:path*',
    '/reports/:path*',
  ],
};