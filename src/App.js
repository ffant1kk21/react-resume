import React from "react";
import MyCard from "./MyCard";

function App() {
  return (
    <div style={{
      padding: "40px",
      fontFamily: "Arial",
      backgroundColor: "#f4f4f4",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#333" }}>Моє Резюме</h1>
      <h2>Ім’я: Максим Косинський</h2>
      <p><strong>Посада:</strong> Студент</p>
      <p><strong>Email:</strong> ffant1kk21@gmail.com</p>
      <p><strong>Телефон:</strong> +380 73 272 21 02</p>
      <p><strong>Навички:</strong> HTML, CSS, JavaScript, React, Git</p>
      <p><strong>Освіта:</strong> ДТЕУ</p>
      <p><strong>Досвід роботи:</strong> - </p>
      <MyCard />
    </div>
  );
}

export default App;
