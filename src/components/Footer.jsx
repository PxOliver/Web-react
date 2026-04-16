function Footer() {
  return (
    <footer className="bg-dark text-white pt-4 pb-3">
      <div className="container">

        <div className="row justify-content-center text-center text-md-start">

          <div className="col-6 col-md-3 mb-3">
            <h5 className="fw-bold">Portafolio</h5>
            <p className="text-light mb-0">
              Desarrollo en React y Bootstrap
            </p>
          </div>

          <div className="col-6 col-md-3 mb-3">
            <h6 className="fw-bold">Contacto</h6>
            <p className="mb-1">📧 zaulx300@gmail.com</p>
            <p className="mb-0">📍 Perú</p>
          </div>

          <div className="col-6 col-md-3 mb-3">
            <h6 className="fw-bold">Navegación</h6>
            <p className="mb-1">Inicio</p>
            <p className="mb-1">Sobre mí</p>
            <p className="mb-0">Proyectos</p>
          </div>

          <div className="col-6 col-md-3 mb-3">
            <h6 className="fw-bold">Recursos</h6>
            <p className="mb-1">Blog</p>
            <p className="mb-1">Documentación</p>
            <p className="mb-0">Portafolio</p>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © 2026 - Oliver Saúl Huamaní Tapara
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;