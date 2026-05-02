import { useEffect, useState } from "react";
import { AiOutlineInstagram } from "react-icons/ai";
import "./App.css";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  function toggleMode() {
    setIsDark((prev) => !prev);
  }

  // sincroniza classe no HTML
  useEffect(() => {
    const html = document.documentElement;

    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div id="container">
      {/* PROFILE */}
      <div id="profile">
        <img
          src={isDark ? "/src/assets/agparts-logo.png" : "/src/assets/agparts-logo-red.jpg"}
          alt={isDark ? "Foto modo claro" : "Foto padrão"}
        />
        <p>Agparts Group</p>
      </div>

      {/* SWITCH */}
      <div id="switch" onClick={toggleMode}>
        <button></button>
        <span></span>
      </div>

      {/* LINKS */}
      <ul>
        <li>
          <a
            href="https://www.linkedin.com/in/amanda-voigt-guimar%C3%A3es/"
            target="_blank"
            rel="noreferrer"
          >
            Acesse meu linkedin
          </a>
        </li>

        <li>
          <a
            href="https://github.com/AmandaVoigt?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            Veja meus projetos
          </a>
        </li>

        <li>
          <a href="/assets/Curriculo Amanda Voigt.pdf" target="_blank" rel="noreferrer">
            Acesse meu currículo
          </a>
        </li>
      </ul>

      {/* SOCIAL */}
      <div id="social-links">
        <a
          href="https://instagram.com/amandavoiigt"
          target="_blank"
          rel="noreferrer"
        >
          <AiOutlineInstagram />
        </a>
      </div>

      {/* FOOTER */}
      <footer></footer>
    </div>
  );
}