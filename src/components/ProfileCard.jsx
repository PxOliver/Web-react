function ProfileCard() {
  return (
    <div className="card border-0 shadow-sm p-4 text-center h-100">

      <img
        src="/img/Yo.jpg"
        alt="Oliver"
        className="rounded-circle shadow mx-auto mb-3"
        style={{ width: "140px", height: "140px", objectFit: "cover" }}
      />

      <h5 className="fw-bold mb-1">Oliver Huamaní</h5>
      <p className="text-muted">Software Engineering Student</p>

      <hr />

      <div className="d-flex justify-content-center gap-2 flex-wrap">

        <span className="badge bg-dark">Frontend</span>
        <span className="badge bg-primary">Backend</span>
        <span className="badge bg-secondary">UI/UX</span>

      </div>

    </div>
  );
}

export default ProfileCard;