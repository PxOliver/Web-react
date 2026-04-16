import { Link } from "react-router-dom";

function AboutSection() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="row justify-content-center align-items-center g-4">

          <div className="col-12 col-md-6">

            <div style={{ maxWidth: "500px", margin: "0 auto" }}>
              <h2 className="fw-bold text-center text-md-start">
                Sobre mí
              </h2>

              <p className="mt-3 text-muted text-center text-md-start">
                Soy estudiante de Ingeniería de Software apasionado por el desarrollo web.
                Me enfoco en crear aplicaciones modernas, escalables y con excelente experiencia de usuario.
              </p>

              <p className="text-muted text-center text-md-start">
                Trabajo principalmente con React, JavaScript y tecnologías frontend actuales,
                buscando siempre mejorar mis habilidades y aportar soluciones reales.
              </p>

              <div className="text-center text-md-start">
                <Link to="/about" className="btn btn-dark mt-3 px-4">
                  Conocer más sobre mí
                </Link>
              </div>
            </div>

          </div>

          <div className="col-12 col-md-4 text-center">
            <img
              src="/img/Yo.jpg"
              alt="Foto Oliver"
              className="img-fluid rounded-circle shadow"
              style={{
                maxWidth: "280px",
                width: "100%",
                transition: "transform 0.3s ease"
              }}
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutSection;