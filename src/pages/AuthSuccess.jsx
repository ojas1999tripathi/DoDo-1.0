// src/pages/AuthSuccess.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { setToken } from "../utils/auth";

export default function AuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      setToken(token);
    }
    // push to homepage after saving token
    navigate("/", { replace: true });
  }, [navigate]);

  return <div className="p-8">Signing you in…</div>;
}
