import "../styles/Form.css";

export function Form({
  setData,
  handleSubmit,
  values,
  isEditing,
  handleSave,
  isSubmitting,
}) {
  function handleOnChange(e, obj) {
    const { name, value } = e.target;
    setData((previousValue) => ({
      ...previousValue,
      [obj]: {
        ...previousValue[obj],
        [name]: value,
      },
    }));
  }

  return (
    <form className="cv-form" onSubmit={handleSubmit}>
      <section className="general">
        <h2>Personal information</h2>
        <label htmlFor="firstName">First name</label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          value={values.general.firstName ?? ""}
          onChange={(e) => handleOnChange(e, "general")}
        />
        <label htmlFor="lastName">Last name</label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          value={values.general.lastName ?? ""}
          onChange={(e) => handleOnChange(e, "general")}
        />
        <label htmlFor="age">Age</label>
        <input
          type="text"
          id="age"
          name="age"
          value={values.general.age ?? ""}
          onChange={(e) => handleOnChange(e, "general")}
        />
        <label htmlFor="address">Address</label>
        <input
          type="text"
          id="address"
          name="address"
          value={values.general.address ?? ""}
          onChange={(e) => handleOnChange(e, "general")}
        />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={values.general.email ?? ""}
          onChange={(e) => handleOnChange(e, "general")}
        />
        <label htmlFor="phone">Phone</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={values.general.phone ?? ""}
          onChange={(e) => handleOnChange(e, "general")}
        />
      </section>
      <section className="education">
        <h2>Education</h2>
        <label htmlFor="schoolName">School name</label>
        <input
          type="text"
          id="schoolName"
          name="schoolName"
          value={values.education.schoolName ?? ""}
          onChange={(e) => handleOnChange(e, "education")}
        />
        <label htmlFor="degree">Degree or qualification</label>
        <input
          type="text"
          id="degree"
          name="degree"
          value={values.education.degree ?? ""}
          onChange={(e) => handleOnChange(e, "education")}
        />
        <label htmlFor="graduationYear">Graduation year</label>
        <input
          type="text"
          id="graduationYear"
          name="graduationYear"
          value={values.education.graduationYear ?? ""}
          onChange={(e) => handleOnChange(e, "education")}
        />
      </section>
      <section className="experience">
        <h2>Experience</h2>
        <label htmlFor="previousWork">Previous work</label>
        <input
          type="text"
          id="previousWork"
          name="previousWork"
          value={values.experience.previousWork ?? ""}
          onChange={(e) => handleOnChange(e, "experience")}
        />
        <label htmlFor="jobTitle">Job title</label>
        <input
          type="text"
          id="jobTitle"
          name="jobTitle"
          value={values.experience.jobTitle ?? ""}
          onChange={(e) => handleOnChange(e, "experience")}
        />
        <label htmlFor="companyName">Company name</label>
        <input
          type="text"
          id="companyName"
          name="companyName"
          value={values.experience.companyName ?? ""}
          onChange={(e) => handleOnChange(e, "experience")}
        />
      </section>
      {isEditing && (
        <button type="button" onClick={handleSave}>
          save
        </button>
      )}
      {!isEditing && <button type="submit">Submit</button>}
      <p>{isSubmitting}</p>
    </form>
  );
}
