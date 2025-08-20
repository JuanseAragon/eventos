import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Link from "next/link";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "AllEvents",
  description: "Explorá y creá eventos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-vh-100 d-flex flex-column">
        <nav className="navbar navbar-expand-lg navbar-dark bg-indigo sticky-top">
          <div className="container">
            <Link className="navbar-brand fw-bold" href="/">
              All<span className="text-primary">Events</span>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#nav"
              aria-controls="nav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div id="nav" className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" href="/todosLosEventos">Eventos</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary ms-lg-3" href="/crear-evento">
                    Crear evento
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <main className="flex-grow-1">{children}</main>

        <footer className="border-top py-4">
          <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center">
            <p className="mb-2 mb-sm-0 small">© 2025 AllEvents — Hecho con Bootstrap</p>
            <ul className="nav small">
              <li className="nav-item"><a className="nav-link" href="#">Contacto</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Términos</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Privacidad</a></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
