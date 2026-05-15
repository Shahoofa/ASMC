import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  Link,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBookButton } from "@/components/MobileBookButton";
import { localBusinessJsonLd } from "@/lib/schema";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-primary">404</h1>
        <p className="mt-4 text-muted-foreground">Page not found.</p>
        <Link to="/" className="btn-primary mt-6">Go home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="btn-primary mt-6">Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dentist in Al Ain | Al Ain Specialized Medical Center (ASMC)" },
      { name: "description", content: "Trusted dental clinic in Al Ain with 25 years of excellence. Implants, orthodontics, veneers, whitening & more. Book today: 054-740-4009." },
      { name: "keywords", content: "dentist Al Ain, dental clinic Al Ain, dental implants Al Ain, orthodontist Al Ain, teeth whitening Al Ain" },
      { property: "og:title", content: "Dentist in Al Ain | Al Ain Specialized Medical Center (ASMC)" },
      { property: "og:description", content: "Trusted dental clinic in Al Ain with 25 years of excellence. Implants, orthodontics, veneers, whitening & more. Book today: 054-740-4009." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://asmc-bmq.ae" },
      { property: "og:image", content: "https://asmc-bmq.ae/images/Logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Dentist in Al Ain | Al Ain Specialized Medical Center (ASMC)" },
      { name: "twitter:description", content: "Trusted dental clinic in Al Ain with 25 years of excellence. Implants, orthodontics, veneers, whitening & more. Book today: 054-740-4009." },
      { name: "twitter:image", content: "https://asmc-bmq.ae/images/Logo.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "https://asmc-bmq.ae/images/Logo.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" },
      { rel: "canonical", href: "https://asmc-bmq.ae" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header transparent={isHome} />
        <main className={`flex-1 pb-20 lg:pb-0 ${isHome ? "" : "pt-[72px]"}`}>
          <Outlet />
        </main>
        <Footer />
        <MobileBookButton />
      </div>
    </QueryClientProvider>
  );
}
