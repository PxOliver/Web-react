function ProjectCard({ project, onView, onCode }) {
  return (
    <div className="col-12 col-md-4 d-flex justify-content-center">

      <div className="card h-100 shadow-sm border-0 text-center w-100">

        <img
          src={project.imagen}
          className="card-img-top"
          alt={project.nombre}
        />

        <div className="card-body d-flex flex-column align-items-center">

          <h5 className="fw-bold">{project.nombre}</h5>

          <p className="text-muted flex-grow-1">
            {project.descripcion}
          </p>

          <div className="d-grid gap-2 w-100">

            <button
              className="btn btn-outline-dark"
              onClick={() => onView(project)}
            >
              Ver proyecto
            </button>

            <button
              className="btn btn-dark"
              onClick={() => onCode(project)}
            >
              Ver código
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProjectCard;