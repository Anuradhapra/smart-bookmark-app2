"use client";
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function BookmarkForm({ refresh }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const addBookmark = async () => {
    setError("");

    if (!title || !url) {
      setError("Both title and URL are required.");
      return;
    }

    if (!isValidUrl(url)) {
      setError("Please enter a valid URL.");
      return;
    }

    setLoading(true);

    const { data: user } = await supabase.auth.getUser();

    await supabase.from("bookmarks").insert({
      title,
      url,
      user_id: user.user.id
    });

    setTitle("");
    setUrl("");
    setLoading(false);
    refresh();
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd"
          }}
        />

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="URL"
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd"
          }}
        />

        <button
          onClick={addBookmark}
          disabled={loading}
          style={{
            background: "#16a34a",
            color: "#fff",
            padding: "10px 16px",
            borderRadius: "8px",
            border: "none"
          }}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>

      {error && (
        <p style={{ color: "red", marginTop: "8px" }}>
          {error}
        </p>
      )}
    </div>
  );
}