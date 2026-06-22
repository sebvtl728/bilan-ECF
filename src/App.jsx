import React, { useState, useEffect } from "react";
import Bilan from "./components/Bilan.jsx";
import "./components/Bilan.css";

const checkAuthorization = () => {
  // 1. Autoriser l'environnement de développement local
  const isLocalhost =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname.startsWith("192.168.");
  if (isLocalhost) {
    return true;
  }

  // 2. Vérifier si la session a déjà été autorisée (persistance au rafraîchissement)
  if (sessionStorage.getItem("octopus_authorized") === "true") {
    return true;
  }

  // 3. Vérifier si l'application est intégrée dans un iframe sur le domaine autorisé
  let isAuthorized = false;
  if (window.location.ancestorOrigins && window.location.ancestorOrigins.length > 0) {
    isAuthorized = Array.from(window.location.ancestorOrigins).includes(
      "https://gestion.octopusdesign.fr"
    );
  }

  // 4. Vérifier si le site d'origine (referrer) est le domaine autorisé
  if (!isAuthorized && document.referrer) {
    try {
      const referrerOrigin = new URL(document.referrer).origin;
      if (referrerOrigin === "https://gestion.octopusdesign.fr") {
        isAuthorized = true;
      }
    } catch (e) {
      console.error("Erreur lors de la lecture du referrer :", e);
    }
  }

  // 5. Enregistrer l'autorisation dans la session
  if (isAuthorized) {
    sessionStorage.setItem("octopus_authorized", "true");
  }

  return isAuthorized;
};

function App() {
  const [authorized, setAuthorized] = useState(checkAuthorization());

  useEffect(() => {
    setAuthorized(checkAuthorization());
  }, []);

  if (!authorized) {
    return (
      <div className="unauthorized-wrapper">
        <div className="unauthorized-card">
          <div className="unauthorized-icon">🔒</div>
          <h1 className="unauthorized-title">Accès non autorisé</h1>
          <p className="unauthorized-text">
            Cette application est sécurisée et doit obligatoirement être lancée
            depuis la plateforme officielle <strong>Octopus Design</strong>.
          </p>
          <a
            href="https://gestion.octopusdesign.fr/"
            className="unauthorized-button"
            rel="noopener noreferrer"
          >
            Aller sur Octopus Design
          </a>
        </div>
      </div>
    );
  }

  return <Bilan />;
}

export default App;
