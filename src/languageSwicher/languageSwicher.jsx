import { useState } from "react";

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState("en");
  const texts = {
    en: {
      greeting: "Hello!",
      description: "This is a language switcher page.",
    },
    fr: {
      greeting: "Bonjour!",
      description: "Ceci est une page de changement de langue.",
    },
    ar: {
      greeting: "مرحبا!",
      description: "هذه صفحة لتغيير اللغة.",
    },
  };

  return (
    <div
      className="container my-5 p-4 shadow rounded bg-light"
      style={{ maxWidth: "600px" }}
    >
      <h2 className="text-center mb-4 text-primary">Language Switcher</h2>

      <div className="d-flex justify-content-center mb-4">
        <button
          className={`btn me-2 ${
            language === "en" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => setLanguage("en")}
        >
          English
        </button>
        <button
          className={`btn me-2 ${
            language === "fr" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => setLanguage("fr")}
        >
          French
        </button>
        <button
          className={`btn ${
            language === "ar" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => setLanguage("ar")}
        >
          Arabic
        </button>
      </div>

      <div className="text-center">
        <h3>{texts[language].greeting}</h3>
        <p>{texts[language].description}</p>
      </div>
    </div>
  );
}
