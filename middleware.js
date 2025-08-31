import { NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
const locales = ["en", "ur", "ar"];

export function middleware(request)
{
    const { pathname } = request.nextUrl;


    if (
        pathname.startsWith("/_next") ||
        pathname.startsWith("/api") ||
        PUBLIC_FILE.test(pathname)
    )
    {
        return NextResponse.next();
    }

    if (locales.some((locale) => pathname.startsWith(`/${locale}`)))
    {
        return NextResponse.next();
    }

    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname}`;
    return NextResponse.rewrite(url);
}
