import Link from "next/link";
import React from "react";

export default function ConfirmacionPage() {
  return (
    <main className="container py-5 flex-grow-1">
  <div className="text-center">
    <h1 className="h3 mb-3 text-success">¡Reserva confirmada!</h1>
    <p className="lead">
      Recibimos tu solicitud y te enviamos un mail con los detalles.
    </p>
    <Link href="/" className="btn btn-primary mt-3">
      Volver al inicio
    </Link>
  </div>
</main>

  );
}
