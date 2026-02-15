"use client";

import { useEffect } from "react";
import { supabase } from "../lib/supabaseClient";


export default function Home() {

  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/auth/callback"
      }
    });
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #6366f1, #3b82f6)"
    }}>
      <div style={{
        background: "#fff",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        textAlign: "center",
        width: "350px"
      }}>
        <h1 style={{ marginBottom: "20px" }}>Smart Bookmark</h1>
        <button
          onClick={login}
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "12px 24px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
            width: "100%"
          }}
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}