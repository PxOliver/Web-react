import { useState } from "react";
import ProjectCard from "../components/ProjectCard";

function Projects() {

  const [selectedProject, setSelectedProject] = useState(null);
  const [showCode, setShowCode] = useState(false);

  const proyectos = [
    {
      nombre: "Sistema de Inventario",
      descripcion: "App web para gestión de productos en tiempo real.",
      imagen: "https://cdn.prod.website-files.com/608710000c1ca9c8a85c798e/65eb18908fa2f033184d9128_control%20inventario%20sistema.webp",
      codigo: `// Inventario App
const productos = [];

function agregarProducto(nombre) {
  productos.push(nombre);
}`
    },
    {
      nombre: "Landing Page React",
      descripcion: "Página moderna responsive con React y Bootstrap.",
      imagen: "https://53.fs1.hubspotusercontent-na1.net/hubfs/53/media/shopifyplus.png",
      codigo: `// Landing Page
function Hero() {
  return <h1>Hola mundo</h1>;
}`
    },
    {
      nombre: "App de Tareas",
      descripcion: "CRUD de tareas usando JavaScript y LocalStorage.",
      imagen: "https://urianviera.com/img-portada-contenidos/php/crud-php-mysql-ventanas-modales.png",
      codigo: `// Todo App
let tareas = [];

function addTask(task) {
  tareas.push(task);
}`
    },
  ];

  return (
    <div className="bg-light min-vh-100 d-flex flex-column justify-content-center py-5">

      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Mis Proyectos</h2>
          <p className="text-muted">
            Algunos proyectos que he desarrollado como práctica y aprendizaje
          </p>
        </div>

        <div className="row justify-content-center g-4">

          {proyectos.map((p, i) => (
            <ProjectCard
              key={i}
              project={p}
              onView={(project) => {
                setSelectedProject(project);
                setShowCode(false);
              }}
              onCode={(project) => {
                setSelectedProject(project);
                setShowCode(true);
              }}
            />
          ))}

        </div>

      </div>

      {selectedProject && (
        <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center p-3">

          <div className="bg-white p-3 rounded shadow" style={{ maxWidth: "750px", width: "100%" }}>

            <h5 className="fw-bold mb-3">{selectedProject.nombre}</h5>

            {!showCode && (
              <>
                <img
                  src={selectedProject.imagen}
                  className="img-fluid rounded mb-3"
                  alt="preview"
                />

                <p>{selectedProject.descripcion}</p>
              </>
            )}

            {showCode && (
              <pre
                className="bg-dark text-light p-3 rounded"
                style={{ fontSize: "13px" }}
              >
                {selectedProject.codigo}
              </pre>
            )}

            <div className="d-flex justify-content-end gap-2 mt-3">

              <button
                className="btn btn-outline-dark"
                onClick={() => setSelectedProject(null)}
              >
                Cerrar
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Projects;