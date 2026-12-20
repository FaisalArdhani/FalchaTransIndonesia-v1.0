import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/design.css?v=20261219";
import "./styles/card-fixes.css";
import "./styles/reference-design.css";

const githubPagesRoute = sessionStorage.getItem("falcha:github-pages-route");
if (githubPagesRoute) {
  sessionStorage.removeItem("falcha:github-pages-route");
  window.history.replaceState(null, "", githubPagesRoute);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
