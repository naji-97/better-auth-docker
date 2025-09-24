import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/utils/auth";

export async function middleware(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    const { pathname } = request.nextUrl;
    if(session && (pathname.startsWith("/login") || pathname.startsWith("/signup") )) {
        console.log(session);
        
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    if(!session && pathname.startsWith("/dashboard")) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
  runtime: "nodejs",
  matcher: ["/dashboard", "/login", "/signup"], // Apply middleware to specific routes
};