import { Routes, Route } from "react-router-dom";
// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from "./assets/hero.png";
// Components
import NavbarComponents from "./components/NavbarComponents.jsx";
// import SkillComponents from "./components/SkillComponents.jsx";
// import FooterComponents from "./components/FooterComponents.jsx";
// End Components

// Pages Components
// Mengimpor halaman-halaman yang akan digunakan dalam aplikasi. Setiap halaman diimpor dari direktori "pages" dan memiliki nama yang sesuai dengan fungsinya, seperti HomePages, SkillPages, ExperiencePages, dan ProjectPages.
import HomePages from "./pages/HomePages.jsx";
import SkillPages from "./pages/SkillPages.jsx";
import ExperiencePages from "./pages/ExperiencePages.jsx";
import ProjectPages from "./pages/ProjectPages.jsx";
// End Pages Components
function App() {
  return (
    <div>
      <NavbarComponents />
      <Routes>
        <Route path="/" Component={HomePages} />
        <Route path="/skills" Component={SkillPages} />
        <Route path="/experiences" Component={ExperiencePages} />
        <Route path="/projects" Component={ProjectPages} />
      </Routes>
      {/* <FooterComponents /> */}
    </div>
  );
}

export default App;
