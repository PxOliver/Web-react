function Skills() {

  const skills = [
    { name: "HTML", level: 85 },
    { name: "CSS", level: 80 },
    { name: "JavaScript", level: 75 }
  ];

  return (
    <div className="mt-5">

      <h4 className="text-center fw-bold mb-4">Habilidades</h4>

      <div className="row g-3 justify-content-center">

        {skills.map((skill) => (
          <div className="col-12 col-md-6" key={skill.name}>

            <div className="card border-0 shadow-sm p-3">

              <div className="d-flex justify-content-between mb-2">
                <span className="fw-semibold">{skill.name}</span>
                <span className="text-muted">{skill.level}%</span>
              </div>

              <div className="progress" style={{ height: "8px" }}>
                <div
                  className="progress-bar bg-dark"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Skills;