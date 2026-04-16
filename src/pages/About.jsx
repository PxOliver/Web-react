import ProfileCard from "../components/ProfileCard";
import AboutInfo from "../components/AboutInfo";
import Skills from "../components/Skills";
import Goals from "../components/Goals";

function About() {
  return (
    <div className="bg-light min-vh-100 d-flex align-items-center py-5">

      <div className="container">

        {/* CONTENIDO CENTRADO */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Sobre mí</h2>
          <p className="text-muted">
            Perfil profesional, habilidades y objetivos
          </p>
        </div>

        {/* BLOQUE PRINCIPAL CENTRADO */}
        <div className="row justify-content-center align-items-center g-4 mb-5">

          <div className="col-12 col-lg-4 d-flex justify-content-center">
            <ProfileCard />
          </div>

          <div className="col-12 col-lg-6">
            <AboutInfo />
          </div>

        </div>

        {/* SECCIONES ABAJO CENTRADAS */}
        <div className="d-flex flex-column align-items-center">

          <div className="w-100">
            <Skills />
          </div>

          <div className="w-100">
            <Goals />
          </div>

        </div>

      </div>

    </div>
  );
}

export default About;