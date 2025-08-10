import { auth } from '@/src/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const { nextUrl } = req
  const isAuth = !!req.auth
  const role = req.auth?.user?.role

  const isProtected = nextUrl.pathname.startsWith('/dashboard') ||
                      nextUrl.pathname.startsWith('/consulente')

  if (!isAuth && isProtected) {
    const url = new URL('/login', nextUrl.origin)
    url.searchParams.set('callbackUrl', nextUrl.pathname)
    return NextResponse.redirect(url)
  }

  // Role checks
  if (isAuth && nextUrl.pathname.startsWith('/consulente') && role !== 'CONSULENTE') {
    return NextResponse.redirect(new URL('/dashboard', nextUrl.origin))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/dashboard/:path*', '/consulente/:path*']
}
