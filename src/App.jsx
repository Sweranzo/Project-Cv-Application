import { useState } from "react";
import { Form } from "./components/Form";
import "./App.css";
import { Project } from "./components/project";

function App() {
  const cv = {
    id: crypto.randomUUID(),
    general: {
      firstName: "",
      lastName: "",
      age: "",
      address: "",
      email: "",
      phone: "",
    },
    education: {
      schoolName: "",
      degree: "",
      graduationYear: "",
    },
    experience: {
      previousWork: "",
      jobTitle: "",
      companyName: "",
    },
  };
  const [formData, setFormData] = useState(cv);
  const [submitted, setSubmitted] = useState([]);
  const [edit, setEditing] = useState(false);
  const [loadingText, setLoadingText] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoadingText("submitting");

    await new Promise((resolve) => {
      setTimeout(() => {
        setSubmitted((previousValue) => [
          ...previousValue,
          { ...formData, id: crypto.randomUUID() },
        ]);
        resolve();
      }, 2000);
    });

    setLoadingText("submitted");
    await new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 1000);
    });

    setLoadingText("");
  }

  function handleEdit(projectId) {
    const selected = submitted.find((project) => project.id === projectId);
    if (!selected) return;
    setFormData(selected);
    setEditing(true);
  }

  function handleSave(e) {
    e.preventDefault();

    setSubmitted((previousValue) =>
      previousValue.map((project) => {
        return project.id === formData.id ? formData : project;
      }),
    );

    setEditing(false);
  }

  function handleDelete(projectId) {
    const index = submitted.findIndex((project) => project.id === projectId);
    if (index !== -1) {
      setSubmitted((previousValue) =>
        previousValue.filter((_, i) => i !== index),
      );
    }
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">Resume builder</p>
        <h1>Build your CV</h1>
        <p>Add your details, then save a copy to review it below.</p>
      </header>
      <div className="workspace">
      <Form
        setData={setFormData}
        handleSubmit={handleSubmit}
        isEditing={edit}
        values={formData}
        handleSave={handleSave}
        isSubmitting={loadingText}
      ></Form>
      <section className="saved-section">
        <div className="section-heading">
          <p className="eyebrow">Your entries</p>
          <h2>Saved CVs</h2>
        </div>
        <Project
          data={submitted}
          editHandler={handleEdit}
          deleteHandler={handleDelete}
        ></Project>
      </section>
      </div>
    </main>
  );
}

export default App;
