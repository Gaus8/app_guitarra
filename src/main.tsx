import { CourseProvider } from "./context/Course";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { PrefsProvider } from "./context/Prefs";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PrefsProvider>
      <BrowserRouter>
        <CourseProvider><App /></CourseProvider>
      </BrowserRouter>
    </PrefsProvider>
  </StrictMode>,
);
