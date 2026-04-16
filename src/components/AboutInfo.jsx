function AboutInfo() {
  return (
    <div className="card border-0 shadow-sm p-4 h-100">

      <h4 className="fw-bold mb-3">Perfil Profesional</h4>

      <p className="text-muted">
        Soy estudiante de Ingeniería de Software en la UTP, enfocado en el desarrollo frontend
        con React y tecnologías modernas del ecosistema web.
      </p>

      <p className="text-muted">
        Me interesa construir interfaces limpias, rápidas y centradas en la experiencia del usuario,
        aplicando buenas prácticas de desarrollo.
      </p>

      <div className="mt-3">

        <span className="badge bg-success me-2">Responsivo</span>
        <span className="badge bg-dark me-2">Clean Code</span>
        <span className="badge bg-primary">UI Design</span>

      </div>

    </div>
  );
}

export default AboutInfo;