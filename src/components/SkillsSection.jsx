function SkillsSection() {
  const skills = [
    { name: "HTML", icon: "bi-filetype-html" },
    { name: "CSS", icon: "bi-filetype-css" },
    { name: "JavaScript", icon: "bi-filetype-js" }
  ];

  return (
    <section className="py-5 skills-bg">
      <div className="container text-center">

        <h2 className="fw-bold text-white">Habilidades</h2>
        <p className="text-light">
          Tecnologías con las que trabajo actualmente
        </p>

        <div className="row mt-4 justify-content-center g-4">

          {skills.map((skill) => (
            <div className="col-6 col-md-3" key={skill.name}>
              <div className="card border-0 shadow p-4 h-100 skill-card">

                <div className="mb-3">
                  <i
                    className={`bi ${skill.icon}`}
                    style={{ fontSize: "40px" }}
                  ></i>
                </div>

                <h5 className="fw-bold">{skill.name}</h5>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default SkillsSection;