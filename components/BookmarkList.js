"use client";
import { supabase } from "../lib/supabaseClient";

export default function BookmarkList({ bookmarks, refresh }) {

  const deleteBookmark = async (id) => {
    await supabase.from("bookmarks").delete().eq("id", id);
    refresh();
  };

  if (!bookmarks.length) {
    return (
      <div style={{
        textAlign: "center",
        padding: "30px",
        color: "#6b7280"
      }}>
        <h3>No bookmarks yet 📂</h3>
        <p>Add your first bookmark above.</p>
      </div>
    );
  }

  return (
    <div>
      {bookmarks.map((bookmark) => (
        <div
          key={bookmark.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px",
            marginBottom: "10px",
            background: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
          }}
        >
          <a
            href={bookmark.url}
            target="_blank"
            style={{ color: "#2563eb", fontWeight: "500" }}
          >
            {bookmark.title}
          </a>

          <button
            onClick={() => deleteBookmark(bookmark.id)}
            style={{
              color: "#ef4444",
              border: "none",
              background: "transparent"
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}