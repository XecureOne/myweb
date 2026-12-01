import React from "react";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

export default function NotFound() {
  return (
    <>
      <title>Page not found · XecureOne</title>
      <meta name="robots" content="noindex" />
      <main
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          padding: "8rem 1.5rem 4rem",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", margin: 0 }}>Page not found</h1>
        <p style={{ maxWidth: "32rem", margin: 0 }}>
          This page doesn't exist or has moved. Try the home page, or get in touch and we'll point you to the
          right place.
        </p>
        <p style={{ display: "flex", gap: "1.5rem", margin: 0 }}>
          <Link to="/">Home</Link>
          <Link to="/contact">Contact</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
