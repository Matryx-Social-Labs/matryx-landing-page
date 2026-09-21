import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Next 16 renamed the middleware convention to proxy; the behaviour is unchanged.
export function proxy(request: NextRequest) {
  const hostname = request.headers.get('host') || '';
  
  // Check if request is from pitch subdomain
  if (hostname === 'pitch.matrixsociallabs.com' || hostname.includes('pitch.matrixsociallabs.com')) {
    const url = request.nextUrl.clone();
    
    // If accessing root, rewrite to /pitch
    if (url.pathname === '/') {
      url.pathname = '/pitch';
      return NextResponse.rewrite(url);
    }
    
    // If accessing any other path, allow it (for assets, etc.)
    return NextResponse.next();
  }
  
  // For all other domains, continue normally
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
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

