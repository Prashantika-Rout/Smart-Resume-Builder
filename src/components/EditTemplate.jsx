import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import "./EditTemplate.css";

export default function EditTemplate() {
  const navigate = useNavigate();

  const [currentSection, setCurrentSection] = useState("personal");
  const [withPhoto, setWithPhoto] = useState(true);
  const [photo, setPhoto] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [pin, setPin] = useState("");
  const [gender, setGender] = useState("");
  const [summary, setSummary] = useState("");

  const [education, setEducation] = useState([""]);
  const [experience, setExperience] = useState([""]);
  const [skills, setSkills] = useState([""]);
  const [projects, setProjects] = useState([""]);
  const [achievements, setAchievements] = useState([""]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const downloadPDF = () => {
    const pdf = new jsPDF("p", "mm", "a4");
    let y = 20;

    pdf.setFontSize(16);
    pdf.text(name, 20, y);
    y += 8;

    pdf.setFontSize(10);
    pdf.text(`${email} | ${phone}`, 20, y);
    y += 6;
    pdf.text(`${state}, ${country} - ${pin}`, 20, y);
    y += 6;
    pdf.text(`Gender: ${gender}`, 20, y);
    y += 10;

    if (summary) {
      pdf.setFontSize(12);
      pdf.text("Summary", 20, y);
      y += 6;
      pdf.setFontSize(10);
      pdf.text(summary, 20, y);
      y += 10;
    }

    if (education.some(e => e.trim())) {
      pdf.setFontSize(12);
      pdf.text("Education", 20, y);
      y += 6;
      pdf.setFontSize(10);
      education.filter(e => e.trim()).forEach(e => {
        pdf.text(`• ${e}`, 20, y);
        y += 5;
      });
      y += 6;
    }

    if (experience.some(e => e.trim())) {
      pdf.setFontSize(12);
      pdf.text("Experience", 20, y);
      y += 6;
      pdf.setFontSize(10);
      experience.filter(e => e.trim()).forEach(e => {
        pdf.text(`• ${e}`, 20, y);
        y += 5;
      });
      y += 6;
    }

    if (skills.some(s => s.trim())) {
      pdf.setFontSize(12);
      pdf.text("Skills", 20, y);
      y += 6;
      pdf.setFontSize(10);
      skills.filter(s => s.trim()).forEach(s => {
        pdf.text(`• ${s}`, 20, y);
        y += 5;
      });
      y += 6;
    }
    if (projects.some(p => p.trim())) {
      pdf.setFontSize(12);
      pdf.text("Projects", 20, y);
      y += 6;
      pdf.setFontSize(10);
      projects.filter(p => p.trim()).forEach(p => {
        pdf.text(`• ${p}`, 20, y);
        y += 5;
      });
      y += 6;
    }

    if (achievements.some(a => a.trim())) {
      pdf.setFontSize(12);
      pdf.text("Achievements & Certifications", 20, y);
      y += 6;
      pdf.setFontSize(10);
      achievements.filter(a => a.trim()).forEach(a => {
        pdf.text(`• ${a}`, 20, y);
        y += 5;
      });
    }

    pdf.save("resume.pdf");
  };

  const repeatField = (data, setData, placeholder) => (
    <>
      {data.map((item, index) => (
        <div className="repeat-field" key={index}>
          <input
            type="text"
            placeholder={placeholder}
            value={item}
            onChange={(e) => {
              const newData = [...data];
              newData[index] = e.target.value;
              setData(newData);
            }}
          />
          <button onClick={() => setData(data.filter((_, i) => i !== index))}>✕</button>
        </div>
      ))}
      <button onClick={() => setData([...data, ""])}>+ Add</button>
    </>
  );

  return (
    <section className="edit-template">
      <aside className="left-panel">
        <button onClick={() => setCurrentSection("personal")}>Personal</button>
        <button onClick={() => setCurrentSection("education")}>Education</button>
        <button onClick={() => setCurrentSection("experience")}>Experience</button>
        <button onClick={() => setCurrentSection("skills")}>Skills</button>
        <button onClick={() => setCurrentSection("projects")}>Projects</button>
        <button onClick={() => setCurrentSection("achievements")}>Achievements</button>
        
      </aside>

      <main className="middle-panel">
        {currentSection === "personal" && (
          <>
            <div className="photo-toggle">
              <label>
                <input
                  type="radio"
                  checked={withPhoto}
                  onChange={() => setWithPhoto(true)}
                /> With Photo
              </label>
              <label>
                <input
                  type="radio"
                  checked={!withPhoto}
                  onChange={() => {
                    setWithPhoto(false);
                    setPhoto(null);
                  }}
                /> Without Photo
              </label>
            </div>

            {withPhoto && (
              <label className="file-label">
                Upload Photo
                <input type="file" accept="image/*" onChange={handlePhotoUpload} hidden />
              </label>
            )}

            <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
            <input placeholder="State" value={state} onChange={e => setState(e.target.value)} />
            <input placeholder="Country" value={country} onChange={e => setCountry(e.target.value)} />
            <input placeholder="Pin Code" value={pin} onChange={e => setPin(e.target.value)} />

            <select value={gender} onChange={e => setGender(e.target.value)}>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <textarea
              placeholder="Summary about yourself"
              value={summary}
              onChange={e => setSummary(e.target.value)}
            />
          </>
        )}

        {currentSection === "education" && repeatField(education, setEducation, "Degree / College / Year")}
        {currentSection === "experience" && repeatField(experience, setExperience, "Role / Company / Duration")}
        {currentSection === "skills" && repeatField(skills, setSkills, "Skill")}
        {currentSection === "projects" && repeatField(projects, setProjects, "Project Title / Description")}
        {currentSection === "achievements" && repeatField(achievements, setAchievements, "Certificate / Achievement")}
      </main>

      <aside className="right-panel">
        <div className="resume-preview">
          {withPhoto && photo && <img src={photo} className="preview-photo" />}
          <h2>{name}</h2>
          <p>{email} | {phone}</p>
          <p>{state}, {country} - {pin}</p>
          <p>{gender}</p>

          {summary && <>
            <h3>Summary</h3>
            <p>{summary}</p>
          </>}

          {education.some(e => e.trim()) && <>
            <h3>Education</h3>
            <ul>{education.filter(e => e.trim()).map((e,i)=><li key={i}>{e}</li>)}</ul>
          </>}

          {experience.some(e => e.trim()) && <>
            <h3>Experience</h3>
            <ul>{experience.filter(e => e.trim()).map((e,i)=><li key={i}>{e}</li>)}</ul>
          </>}

          {skills.some(s => s.trim()) && <>
            <h3>Skills</h3>
            <ul>{skills.filter(s => s.trim()).map((s,i)=><li key={i}>{s}</li>)}</ul>
          </>}
          {projects.some(p => p.trim()) && <>
            <h3>Projects</h3>
            <ul>{projects.filter(p => p.trim()).map((p,i)=><li key={i}>{p}</li>)}</ul>
          </>}

          {achievements.some(a => a.trim()) && <>
            <h3>Achievements</h3>
            <ul>{achievements.filter(a => a.trim()).map((a,i)=><li key={i}>{a}</li>)}</ul>
          </>}

          <button className="download-btn" onClick={downloadPDF}>Download PDF</button>
          <button className="back-btn" onClick={() => navigate("/")}>Back</button>
        </div>
      </aside>
    </section>
  );
}
