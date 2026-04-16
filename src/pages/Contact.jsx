function Contact() {
  return (
    <div className="bg-light d-flex flex-column min-vh-100">

      <div className="container py-5 flex-grow-1 d-flex flex-column justify-content-center">

        <div className="text-center mb-4">
          <h2 className="fw-bold">Contacto</h2>
          <p className="text-muted">
            ¿Tienes alguna idea o proyecto? Escríbeme y conversemos.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-md-9 col-lg-6">

            <form className="bg-white shadow p-4 p-md-5 rounded">

              <div className="mb-3 text-start">
                <label className="form-label fw-semibold">Nombre completo</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ingresa tu nombre completo"
                />
              </div>

              <div className="mb-3 text-start">
                <label className="form-label fw-semibold">Correo electrónico</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="ejemplo@email.com"
                />
              </div>

              <div className="mb-3 text-start">
                <label className="form-label fw-semibold">Teléfono (opcional)</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+51 999 999 999"
                />
              </div>

              <div className="mb-3 text-start">
                <label className="form-label fw-semibold">Asunto</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: Proyecto web, consulta, colaboración..."
                />
              </div>

              <div className="mb-4 text-start">
                <label className="form-label fw-semibold">Mensaje</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Escribe tu mensaje aquí..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-dark w-100 py-2">
                Enviar mensaje
              </button>

              <p className="text-muted text-center mt-3 mb-0" style={{ fontSize: "0.85rem" }}>
                Normalmente respondo en menos de 24 horas
              </p>

            </form>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Contact;