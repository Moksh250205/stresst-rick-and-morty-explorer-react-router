import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { AppProvider } from "./context/AppContext";
import { ToastProvider } from "./context/ToastContext";
import { ToastContainer } from "./components/Toast";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="bg-[var(--color-bg-start)] text-[var(--color-text-primary)] font-sans antialiased">
        <ToastProvider>
          <AppProvider>
            {children}
          </AppProvider>
          <ToastContainer />
        </ToastProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-screen p-4 pt-16 container mx-auto">
      <div className="neu-panel p-6 md:p-8">
        <h1 className="text-5xl font-bold uppercase tracking-tight text-[var(--color-midnight)] bg-[var(--color-accent)] border-[3px] border-[var(--color-ink)] shadow-[6px_6px_0_0_var(--color-ink)] px-4 py-2 inline-block">
          {message}
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-6 text-lg font-semibold">{details}</p>
        {stack && (
          <pre className="w-full p-4 overflow-x-auto mt-6 bg-[var(--color-surface-light)] border-[3px] border-[var(--color-ink)] shadow-[6px_6px_0_0_var(--color-ink)] rounded-none">
            <code className="text-sm">{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}

//Include for buggr 
