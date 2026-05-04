import { useEffect, useState } from "react";
import {
  AiOutlineInstagram,
  AiFillYoutube,
  AiFillFacebook,
  AiOutlineMail,
  AiOutlineGlobal,
  AiOutlineMobile,
  AiOutlineShoppingCart,
  AiOutlineWhatsApp,
} from "react-icons/ai";
import "./App.css";
import LogoDark from "./assets/agparts-logo-red.jpg"
import LogoLight from "./assets/agparts-logo.png"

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
          src={
            isDark
              ? LogoDark 
              : LogoLight
          }
          alt={isDark ? "Foto modo claro" : "Foto padrão"}
        />
        <h3>Agparts Group</h3>
        <p>
          Pioneira em venda de peças para motores estacionários na região de
          Votorantim!
        </p>
      </div>

      {/* SWITCH */}
      <div id="switch" onClick={toggleMode}>
        <button></button>
        <span></span>
      </div>

      {/* LINKS */}
      <ul>
        <li>
          <a href="https://www.agpartsbr.com/">
            <div className="left">
              <span className="icon">
                <AiOutlineGlobal />
              </span>
              <div className="text">
                <strong >SITE</strong>
                <p>Entre e confira mais de 7 mil produtos!</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>

        <li>
          <a href="https://api.whatsapp.com/send?phone=5515998105777&text=Bem-vindo%20a%20AGParts%20Group!">
            <div className="left">
              <span className="icon">
                <AiOutlineWhatsApp />
              </span>
              <div className="text">
                <strong>WHATSAPP</strong>
                <p>Entre em contato e fale com nossos vendedores!</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>

        <li>
          <a href="https://mamdiesel.mercadoshops.com.br/">
            <div className="left">
              <span className="icon">
                <AiOutlineShoppingCart />
              </span>
              <div className="text">
                <strong>MERCADO LIVRE / MAM DIESEL</strong>
                <p>Acesse a MAM DIESEL no mercado livre!</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>

        <li>
          <a href="https://i9p.app/agparts">
            <div className="left">
              <span className="icon">
                <AiOutlineMobile />
              </span>
              <div className="text">
                <strong>APP</strong>
                <p>Se cadastre e compre sem sair de casa!</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>

        <li>
          <a href="#">
            <div className="left">
              <span className="icon">
                <AiOutlineMail />
              </span>
              <div className="text">
                <strong>E-MAIL</strong>
                <p>Compre pelo E-mail também!</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>

        <li>
          <a href="https://www.instagram.com/agparts/">
            <div className="left">
              <span className="icon">
                <AiOutlineInstagram />
              </span>
              <div className="text">
                <strong>INSTAGRAM</strong>
                <p>Nos siga no Instagram e fique por dentro de cupons!</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>

        <li>
          <a href="https://www.facebook.com/agpartspecas/">
            <div className="left">
              <span className="icon">
                <AiFillFacebook />
              </span>
              <div className="text">
                <strong>FACEBOOK</strong>
                <p>Nos siga no Facebook e fique por dentro das promoções!</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>

        <li>
          <a href="https://www.youtube.com/watch?v=qoOhN26ogV4">
            <div className="left">
              <span className="icon">
                <AiFillYoutube />
              </span>
              <div className="text">
                <strong>YOUTUBE</strong>
                <p>Os motores movem o mundo! Acesse nosso YouTube.</p>
              </div>
            </div>
            <span className="arrow">›</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
