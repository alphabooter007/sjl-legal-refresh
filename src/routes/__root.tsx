import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="eyebrow mb-6">Error 404</div>
        <h1 className="font-serif" style={{ fontSize: "clamp(2.25rem,4vw,3rem)", fontWeight: 400 }}>
          Page not found
        </h1>
        <p className="mt-6 text-ink-secondary mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-10">
          <Link to="/" className="btn-primary">Return home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="eyebrow mb-6">Something went wrong</div>
        <h1 className="font-serif" style={{ fontSize: "clamp(2.25rem,4vw,3rem)", fontWeight: 400 }}>
          This page didn't load
        </h1>
        <p className="mt-6 text-ink-secondary mx-auto">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-primary"
          >
            Try again
          </button>
          <a href="/" className="link-arrow">Return home →</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SJL Jimenez Lunz — Independent Luxembourg Business Law Firm" },
      { name: "description", content: "SJL is a high-end independent business law firm in Luxembourg. Banking & finance, corporate, structured finance, insolvency & restructuring, tax." },
      { name: "author", content: "SJL Jimenez Lunz" },
      { property: "og:title", content: "SJL Jimenez Lunz — Independent Luxembourg Business Law Firm" },
      { property: "og:description", content: "Diligent, responsive, pragmatic and legally excellent — leading law firm in banking, finance and corporate matters since 2010." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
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
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
