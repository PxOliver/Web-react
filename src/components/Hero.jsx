import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="text-white d-flex align-items-center position-relative overflow-hidden"
      style={{
        minHeight: "60vh",
        backgroundImage: `url('/img/bg.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
        
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: "linear-gradient(120deg, rgba(0,0,0,0.7), rgba(0,0,0,0.4))"
        }}
      ></div>

      <div className="container text-center position-relative">

        <div className="mx-auto" style={{ maxWidth: "700px" }}>

          <h1 className="fw-bold display-4">
            Oliver Saúl Huamaní Tapara
          </h1>

          <p className="lead mt-3">
            Estudiante de Ingeniería de Software | React Developer
          </p>

          <p className="mb-4">
            Universidad Tecnológica del Perú
          </p>

          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/projects" className="btn btn-primary btn-lg shadow">
              Ver proyectos
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;