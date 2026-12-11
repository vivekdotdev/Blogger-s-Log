import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

if (import.meta.env.MODE !== "demo" && import.meta.env.VITE_CLERK_PUBLISHABLE_KEY) {
  void import("./full-app.jsx");
} else {
  void import("./demo/Demo.jsx").then(({ default: Demo }) => {
    createRoot(document.getElementById("root")).render(
      <StrictMode><Demo /></StrictMode>,
    );
  });
}
