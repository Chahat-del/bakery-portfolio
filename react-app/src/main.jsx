import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css";
import { AuthProvider } from "./AuthContext";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <App />
  </AuthProvider>
);
