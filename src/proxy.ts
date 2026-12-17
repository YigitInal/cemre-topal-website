import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  SUPABASE_KEY as key,
  SUPABASE_URL as url,
} from "@/lib/supabase/config";

/**
 * /panel altını korur: oturumu tazeler, giriş yapılmamışsa /panel/giris'e yönlendirir.
 * (Bu Next.js sürümünde middleware'in yeni adı proxy'dir.)
 */
export async function proxy(request: NextRequest) {
  const isLogin = request.nextUrl.pathname === "/panel/giris";

  // Supabase henüz bağlanmadıysa panel kendi uyarısını gösterir
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims?.sub);

  if (!signedIn && !isLogin) {
    const to = request.nextUrl.clone();
    to.pathname = "/panel/giris";
    to.search = "";
    return NextResponse.redirect(to);
  }
  if (signedIn && isLogin) {
    const to = request.nextUrl.clone();
    to.pathname = "/panel";
    to.search = "";
    return NextResponse.redirect(to);
  }
  return response;
}

export const config = {
  matcher: ["/panel", "/panel/:path*"],
};
