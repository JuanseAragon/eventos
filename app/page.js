"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const bootstrap = require("bootstrap");
      const myCarouselElement = document.querySelector('#carouselExample');
      new bootstrap.Carousel(myCarouselElement, {
        interval: 2000,
        touch: false
      });
    }
  }, []);


  return (
    <div>
      <main>
          <>
  {/* CAROUSEL */}
  <div
    id="carouselExample"
    className="carousel slide"
    data-bs-ride="carousel"
    data-bs-interval={3000}
  >
    <div className="carousel-inner">
      <div className="carousel-item active">
        <img src="/img/event-1.jpg" className="d-block w-100" alt="Evento 1" />
      </div>
      <div className="carousel-item">
        <img src="/img/event-2.jpg" className="d-block w-100" alt="Evento 2" />
      </div>
      <div className="carousel-item">
        <img src="/img/event-3.jpg" className="d-block w-100" alt="Evento 3" />
      </div>
    </div>
    <button
      className="carousel-control-prev"
      type="button"
      data-bs-target="#carouselExample"
      data-bs-slide="prev"
    >
      <span className="carousel-control-prev-icon" aria-hidden="true" />
      <span className="visually-hidden">Anterior</span>
    </button>
    <button
      className="carousel-control-next"
      type="button"
      data-bs-target="#carouselExample"
      data-bs-slide="next"
    >
      <span className="carousel-control-next-icon" aria-hidden="true" />
      <span className="visually-hidden">Siguiente</span>
    </button>
  </div>
  {/* CONTENT */}
  <main className="container my-5 flex-grow-1">
    <section className="my-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="mb-0">Últimos eventos</h3>
        <a className="btn btn-outline-primary btn-sm" href="events.html">
          Ver todos
        </a>
      </div>
      <div className="row g-3">
        {/* Tarjeta 1 */}
        <div className="col-12 col-sm-6 col-lg-4">
          <article className="card card-violet h-100">
            <img
              src="https://picsum.photos/600/360?1"
              className="card-img-top"
              alt="Indie Fest Salta"
            />
            <div className="card-body d-flex flex-column">
              <span className="badge text-bg-secondary w-fit mb-2">
                Vie 23 Ago • 20:00
              </span>
              <h5 className="card-title">Indie Fest Salta</h5>
              <p className="card-text small text-body-secondary">
                Teatro Provincial • Salta
              </p>
              <div className="mt-auto d-flex gap-2">
                <a href="event-detail.html" className="btn btn-primary btn-sm">
                  Detalle
                </a>
                <button className="btn btn-outline-secondary btn-sm">
                  Guardar
                </button>
              </div>
            </div>
          </article>
        </div>
        {/* Tarjeta 2 */}
        <div className="col-12 col-sm-6 col-lg-4">
          <article className="card card-violet h-100">
            <img
              src="https://picsum.photos/600/360?2"
              className="card-img-top"
              alt="Tech Meetup"
            />
            <div className="card-body d-flex flex-column">
              <span className="badge text-bg-secondary w-fit mb-2">
                Sáb 24 Ago • 18:30
              </span>
              <h5 className="card-title">Tech Meetup Norte</h5>
              <p className="card-text small text-body-secondary">
                Centro Cultural • Salta
              </p>
              <div className="mt-auto d-flex gap-2">
                <a href="event-detail.html" className="btn btn-primary btn-sm">
                  Detalle
                </a>
                <button className="btn btn-outline-secondary btn-sm">
                  Guardar
                </button>
              </div>
            </div>
          </article>
        </div>
        {/* Tarjeta 3 */}
        <div className="col-12 col-sm-6 col-lg-4">
          <article className="card card-violet h-100">
            <img
              src="https://picsum.photos/600/360?3"
              className="card-img-top"
              alt="Feria Gastronómica"
            />
            <div className="card-body d-flex flex-column">
              <span className="badge text-bg-secondary w-fit mb-2">
                Dom 25 Ago • 12:00
              </span>
              <h5 className="card-title">Feria Gastronómica</h5>
              <p className="card-text small text-body-secondary">
                Plaza 9 de Julio • Salta
              </p>
              <div className="mt-auto d-flex gap-2">
                <a href="event-detail.html" className="btn btn-primary btn-sm">
                  Detalle
                </a>
                <button className="btn btn-outline-secondary btn-sm">
                  Guardar
                </button>
              </div>
            </div>
          </article>
        </div>
        {/* Tarjeta 4 */}
        <div className="col-12 col-sm-6 col-lg-4">
          <article className="card card-violet h-100">
            <img
              src="https://picsum.photos/600/360?4"
              className="card-img-top"
              alt="Charla UX/UI"
            />
            <div className="card-body d-flex flex-column">
              <span className="badge text-bg-secondary w-fit mb-2">
                Lun 26 Ago • 19:00
              </span>
              <h5 className="card-title">Charla UX/UI para Devs</h5>
              <p className="card-text small text-body-secondary">
                Auditorio UNSa • Salta
              </p>
              <div className="mt-auto d-flex gap-2">
                <a href="event-detail.html" className="btn btn-primary btn-sm">
                  Detalle
                </a>
                <button className="btn btn-outline-secondary btn-sm">
                  Guardar
                </button>
              </div>
            </div>
          </article>
        </div>
        {/* Tarjeta 5 */}
        <div className="col-12 col-sm-6 col-lg-4">
          <article className="card card-violet h-100">
            <img
              src="https://picsum.photos/600/360?5"
              className="card-img-top"
              alt="Torneo eSports"
            />
            <div className="card-body d-flex flex-column">
              <span className="badge text-bg-secondary w-fit mb-2">
                Mar 27 Ago • 16:00
              </span>
              <h5 className="card-title">Torneo eSports</h5>
              <p className="card-text small text-body-secondary">
                Estadio Delmi • Salta
              </p>
              <div className="mt-auto d-flex gap-2">
                <a href="event-detail.html" className="btn btn-primary btn-sm">
                  Detalle
                </a>
                <button className="btn btn-outline-secondary btn-sm">
                  Guardar
                </button>
              </div>
            </div>
          </article>
        </div>
        {/* Tarjeta 6 */}
        <div className="col-12 col-sm-6 col-lg-4">
          <article className="card card-violet h-100">
            <img
              src="https://picsum.photos/600/360?6"
              className="card-img-top"
              alt="Concierto Sinfónico"
            />
            <div className="card-body d-flex flex-column">
              <span className="badge text-bg-secondary w-fit mb-2">
                Mié 28 Ago • 21:00
              </span>
              <h5 className="card-title">Concierto Sinfónico</h5>
              <p className="card-text small text-body-secondary">
                Teatro Provincial • Salta
              </p>
              <div className="mt-auto d-flex gap-2">
                <a href="event-detail.html" className="btn btn-primary btn-sm">
                  Detalle
                </a>
                <button className="btn btn-outline-secondary btn-sm">
                  Guardar
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
</>

      </main>
    </div>
  );
}
