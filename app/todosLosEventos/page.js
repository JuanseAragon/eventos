import React from 'react';

export default function TodosLosEventosPage() {
  return (
    <main className="container my-4 flex-grow-1">
  {/* Título + filtros (visual only) */}
  <section className="filters-sticky py-2 mb-3 border-bottom">
    <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
      <h1 className="h4 mb-0">Todos los eventos</h1>
      <div className="btn-group flex-wrap" role="group" aria-label="Filtros">
        <button
          type="button"
          className="btn btn-primary"
          data-bs-toggle="button"
          aria-pressed="true"
        >
          Todos
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Música
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Tecnología
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Gastronomía
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Deportes
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Arte
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Gratis
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Hoy
        </button>
        <button
          type="button"
          className="btn btn-outline-primary"
          data-bs-toggle="button"
        >
          Esta semana
        </button>
      </div>
    </div>
  </section>
  {/* Grid 12 eventos */}
  <section className="my-3">
    <div className="row g-3">
      {/* Reutilizo el patrón de tarjeta; cambiá títulos/fechas/lugares a gusto */}
      {/* 1 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev1/600/360"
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
      {/* 2 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev2/600/360"
            className="card-img-top"
            alt="Tech Meetup Norte"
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
      {/* 3 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev3/600/360"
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
      {/* 4 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev4/600/360"
            className="card-img-top"
            alt="Charla UX/UI para Devs"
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
      {/* 5 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev5/600/360"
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
      {/* 6 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev6/600/360"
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
      {/* 7 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev7/600/360"
            className="card-img-top"
            alt="Feria de Diseño"
          />
          <div className="card-body d-flex flex-column">
            <span className="badge text-bg-secondary w-fit mb-2">
              Jue 29 Ago • 15:00
            </span>
            <h5 className="card-title">Feria de Diseño</h5>
            <p className="card-text small text-body-secondary">
              Centro de Convenciones • Salta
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
      {/* 8 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev8/600/360"
            className="card-img-top"
            alt="Ciclo de Cine"
          />
          <div className="card-body d-flex flex-column">
            <span className="badge text-bg-secondary w-fit mb-2">
              Jue 29 Ago • 20:30
            </span>
            <h5 className="card-title">Ciclo de Cine</h5>
            <p className="card-text small text-body-secondary">
              Espacio INCAA • Salta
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
      {/* 9 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev9/600/360"
            className="card-img-top"
            alt="Jam de Música"
          />
          <div className="card-body d-flex flex-column">
            <span className="badge text-bg-secondary w-fit mb-2">
              Vie 30 Ago • 22:00
            </span>
            <h5 className="card-title">Jam de Música</h5>
            <p className="card-text small text-body-secondary">
              La Cultural • Salta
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
      {/* 10 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev10/600/360"
            className="card-img-top"
            alt="Maratón Solidaria"
          />
          <div className="card-body d-flex flex-column">
            <span className="badge text-bg-secondary w-fit mb-2">
              Sáb 31 Ago • 08:00
            </span>
            <h5 className="card-title">Maratón Solidaria</h5>
            <p className="card-text small text-body-secondary">
              Parque San Martín • Salta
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
      {/* 11 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev11/600/360"
            className="card-img-top"
            alt="Expo Arte Joven"
          />
          <div className="card-body d-flex flex-column">
            <span className="badge text-bg-secondary w-fit mb-2">
              Sáb 31 Ago • 17:00
            </span>
            <h5 className="card-title">Expo Arte Joven</h5>
            <p className="card-text small text-body-secondary">
              Museo de Bellas Artes • Salta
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
      {/* 12 */}
      <div className="col-12 col-sm-6 col-lg-4">
        <article className="card card-violet h-100">
          <img
            src="https://picsum.photos/seed/ev12/600/360"
            className="card-img-top"
            alt="Workshop React"
          />
          <div className="card-body d-flex flex-column">
            <span className="badge text-bg-secondary w-fit mb-2">
              Dom 1 Sep • 10:00
            </span>
            <h5 className="card-title">Workshop React</h5>
            <p className="card-text small text-body-secondary">
              Cowork Norte • Salta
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

  );
}