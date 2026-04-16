import { Link } from "react-router-dom";

function CTASection() {
  return (
    <section className="py-5 text-center border-top">
      <div className="container">

        <div className="row justify-content-center">
          <div className="col-12 col-md-8">

            <h3 className="fw-bold">
              ¿Tienes un proyecto en mente?
            </h3>

            <p className="mt-3 text-muted">
              Estoy disponible para colaborar en proyectos y seguir creciendo como desarrollador.
            </p>

            <div className="mt-3">
              <Link to="/contact" className="btn btn-primary px-4">
                Contáctame
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default CTASection;