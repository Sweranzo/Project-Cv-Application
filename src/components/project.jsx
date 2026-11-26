import "../styles/project.css";

export function Project({ data, editHandler, deleteHandler }) {
  return (
    <div className="cv-list">
      {data.map((project) => (
        <article className="cv-card" key={project.id}>
          <h2>
            {[project.general.firstName, project.general.lastName]
              .filter(Boolean)
              .join(" ") || "Untitled CV"}
          </h2>
          <div className="cv-card-section">
            <h3>Personal</h3>
            <p>
              <strong>Age:</strong> {project.general.age}
            </p>
            <p>
              <strong>Address:</strong> {project.general.address}
            </p>
            <p>
              <strong>Email:</strong> {project.general.email}
            </p>
            <p>
              <strong>Phone:</strong> {project.general.phone}
            </p>
          </div>
          <div className="cv-card-section">
            <h3>Education</h3>
            <p>
              <strong>School:</strong> {project.education.schoolName}
            </p>
            <p>
              <strong>Qualification:</strong> {project.education.degree}
            </p>
            <p>
              <strong>Graduation year:</strong>{" "}
              {project.education.graduationYear}
            </p>
          </div>
          <div className="cv-card-section">
            <h3>Experience</h3>
            <p>
              <strong>Previous work:</strong> {project.experience.previousWork}
            </p>
            <p>
              <strong>Job title:</strong> {project.experience.jobTitle}
            </p>
            <p>
              <strong>Company:</strong> {project.experience.companyName}
            </p>
          </div>
          <div className="cv-card-actions">
            <button type="button" onClick={() => editHandler(project.id)}>
              Edit
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={() => deleteHandler(project.id)}
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
