"use client";
import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(to right,#1e3c72,#2a5298)"
    }}>
      <SignIn routing="hash" />
    </div>
  );
}
