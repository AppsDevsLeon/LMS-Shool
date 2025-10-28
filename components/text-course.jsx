import React from "react";
import TitleSection from "../components/Reusable/TitleSection";
import ContentSection from "../components/Reusable/CourseContent";
import Sidebar from "../components/NavBar/Sidebar"; // Usa la misma sidebar
import { useParams } from "react-router-dom";
import { rawFiles } from "../data/rawFiles"; // Asegúrate de tener tus cursos en JSON o como Markdown

const TextCourse = () => {
  const { id } = useParams();
  const content = rawFiles[`module${id}`]; // Asume estructura por módulos

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <main style={{ marginLeft: "300px", padding: "2rem", width: "100%" }}>
        <TitleSection title={content?.title || "Curso"} />
        <ContentSection markdown={content?.content || "Contenido no disponible"} />
      </main>
    </div>
  );
};

export default TextCourse;
