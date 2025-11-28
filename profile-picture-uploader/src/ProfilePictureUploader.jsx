import React, { useState, useEffect } from "react";

const LOCAL_STORAGE_KEY = "profilePicture";

export default function ProfilePictureUploader() {
  const [preview, setPreview] = useState(null);

  // Load saved image from localStorage on first render
  useEffect(() => {
    const savedImage = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedImage) {
      setPreview(savedImage);
    }
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Optional: check if file is an image
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Image = reader.result; // data URL
      setPreview(base64Image);
      localStorage.setItem(LOCAL_STORAGE_KEY, base64Image);
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    setPreview(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f4f4",
      }}
    >
      <div
        style={{
          padding: "20px",
          borderRadius: "12px",
          background: "#fff",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
          maxWidth: "320px",
          width: "100%",
        }}
      >
        <h2>Profile Picture</h2>

        {/* Preview box */}
        <div
          style={{
            margin: "15px auto",
            width: "150px",
            height: "150px",
            borderRadius: "50%",
            border: "2px dashed #ccc",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#fafafa",
          }}
        >
          {preview ? (
            <img
              src={preview}
              alt="Profile preview"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <span style={{ fontSize: "12px", color: "#777" }}>
              No image selected
            </span>
          )}
        </div>

        {/* File upload input */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ marginTop: "10px" }}
        />

        <div style={{ marginTop: "15px" }}>
          <button
            type="button"
            onClick={handleClear}
            disabled={!preview}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              cursor: preview ? "pointer" : "not-allowed",
              background: preview ? "#e74c3c" : "#ccc",
              color: "#fff",
            }}
          >
            Remove Picture
          </button>
        </div>

        <p style={{ fontSize: "11px", marginTop: "10px", color: "#666" }}>
          Image is saved in localStorage using key: <code>{LOCAL_STORAGE_KEY}</code>
        </p>
      </div>
    </div>
  );
}
