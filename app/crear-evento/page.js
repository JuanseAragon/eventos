"use client";
import React, { useRef, useState } from 'react';
import Link from 'next/link';

export default function CrearEventoPage() {
    const formRef = useRef(null);
    const [lugarSeleccionado, setLugarSeleccionado] = useState('');
    const [selectedCard, setSelectedCard] = useState('');
    const [wasValidated, setWasValidated] = useState(false);

  const venues = [
    {
      id: "Teatro Provincial",
      img: "https://picsum.photos/600/360?venue1",
      title: "Teatro Provincial",
      address: "Zuviría 70, Salta",
      desc: "Espacio ideal para conciertos y conferencias de gran escala."
    },
    {
      id: "Centro Cultural",
      img: "https://picsum.photos/600/360?venue2",
      title: "Centro Cultural",
      address: "Belgrano 120, Salta",
      desc: "Salas modulares para talleres, meetups y exposiciones."
    },
    {
      id: "Auditorio UNSa",
      img: "https://picsum.photos/600/360?venue3",
      title: "Auditorio UNSa",
      address: "Av. Bolivia 5150, Salta",
      desc: "Excelente acústica y equipamiento para charlas técnicas."
    }
  ];

  const handleVenueSelect = (id) => {
    setLugarSeleccionado(id);
    setSelectedCard(id);
  };

  const handleSubmit = (e) => {
    const form = formRef.current;
    setWasValidated(true);

    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (!lugarSeleccionado) {
      e.preventDefault();
      e.stopPropagation();
      alert('Seleccioná un lugar antes de continuar.');
      return;
    }
  };

  return (
    <main className="container my-4 flex-grow-1">
      <h1 className="h3 mb-4">Crear evento</h1>
      <form
        ref={formRef}
        action="/confirmacion"
        method="get"
        id="crearEventoForm"
        className={`needs-validation${wasValidated ? ' was-validated' : ''}`}
        noValidate
        onSubmit={handleSubmit}
      >
        {/* Paso 1: Datos personales */}
        <section className="mb-4">
          <h2 className="h5 mb-3">1) Tus datos</h2>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Nombre</label>
              <input name="nombre" className="form-control" required />
              <div className="invalid-feedback">Ingresá tu nombre.</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Apellido</label>
              <input name="apellido" className="form-control" required />
              <div className="invalid-feedback">Ingresá tu apellido.</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="tu@mail.com"
                required
              />
              <div className="invalid-feedback">Email válido requerido.</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Teléfono</label>
              <input
                type="tel"
                name="telefono"
                className="form-control"
                placeholder="+54 9 ..."
                required
              />
              <div className="invalid-feedback">Ingresá un teléfono.</div>
            </div>
          </div>
        </section>
        <hr className="my-4" />
        {/* Paso 2: Selección de lugar */}
        <section className="mb-4">
          <h2 className="h5 mb-3">2) Elegí el lugar</h2>
          <input type="hidden" name="lugar" id="lugarSeleccionado" value={lugarSeleccionado} required />
          <div className="row g-3">
            {venues.map(venue => (
              <div className="col-12 col-md-6 col-lg-4" key={venue.id}>
                <article
                  className={`card h-100 venue-card${selectedCard === venue.id ? ' selected border-primary shadow' : ''}`}
                  data-venue-id={venue.id}
                >
                  <img
                    src={venue.img}
                    className="card-img-top"
                    alt={venue.title}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{venue.title}</h5>
                    <p className="small text-body-secondary mb-1">
                      {venue.address}
                    </p>
                    <p className="small flex-grow-1">
                      {venue.desc}
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline-primary w-100 seleccionar-venue"
                      onClick={() => handleVenueSelect(venue.id)}
                    >
                      Seleccionar
                    </button>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="form-text mt-2">
            Debés seleccionar un lugar para continuar.
          </div>
        </section>
        <hr className="my-4" />
        {/* Paso 3: Horario */}
        <section className="mb-4">
          <h2 className="h5 mb-3">3) Elegí el horario</h2>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Fecha y hora</label>
              <input
                type="datetime-local"
                name="fechaHora"
                className="form-control"
                required
              />
              <div className="invalid-feedback">Seleccioná fecha y hora.</div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Duración (hs)</label>
              <input
                type="number"
                name="duracion"
                className="form-control"
                min={1}
                max={12}
                defaultValue={2}
                required
              />
              <div className="invalid-feedback">Indicá una duración válida.</div>
            </div>
          </div>
        </section>
        <div className="d-flex gap-2">
          <Link href="/" className="btn btn-outline-secondary">
            Cancelar
          </Link>
          <button type="submit" className="btn btn-primary">
            Aceptar
          </button>
        </div>
      </form>
    </main>
  );
}