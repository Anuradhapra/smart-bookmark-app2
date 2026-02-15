"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import BookmarkForm from "../../components/BookmarkForm";
import BookmarkList from "../../components/BookmarkList";

export default function Dashboard() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔒 Protected Route
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        window.location.href = "/";
      }
    };
    checkUser();
  }, []);

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false });

    setBookmarks(data || []);
    setLoading(false);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.replace("/");
  };

  useEffect(() => {
    fetchBookmarks();

    const channel = supabase
      .channel("realtime-bookmarks")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        fetchBookmarks
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  return (
    <div style={{
      maxWidth: "700px",
      margin: "60px auto"
    }}>
      <div style={{
        background: "#ffffff",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
      }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <h2>My Bookmarks</h2>
          <button
            onClick={logout}
            style={{
              background: "#ef4444",
              color: "white",
              padding: "8px 16px",
              borderRadius: "8px",
              border: "none"
            }}
          >
            Logout
          </button>
        </div>

        <BookmarkForm refresh={fetchBookmarks} />

        {loading ? (
          <div style={{ textAlign: "center", padding: "30px" }}>
            <div style={{
              width: "30px",
              height: "30px",
              border: "4px solid #ddd",
              borderTop: "4px solid #3b82f6",
              borderRadius: "50%",
              margin: "auto",
              animation: "spin 1s linear infinite"
            }}></div>
          </div>
        ) : (
          <BookmarkList bookmarks={bookmarks} refresh={fetchBookmarks} />
        )}
      </div>
    </div>
  );
}