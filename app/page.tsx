"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    // Calls the API's test endpoint from the browser
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/test`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(() => setStatus("Connected ✓"))
      .catch(() => setStatus("Could not reach the API ✗"));
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Stitchcraft</h1>
      <p className="mt-2">{status}</p>
    </main>
  );
}