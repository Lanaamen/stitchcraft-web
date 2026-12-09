"use client"; // Runs in the browser, because it checks the API after the page loads

import { useEffect, useState } from "react";

export default function ApiStatus() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    // Calls the API's test endpoint from the browser
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/test`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(() => setStatus("API connected ✓"))
      .catch(() => setStatus("Could not reach the API ✗"));
  }, []);

  // text-sm = small text, opacity-60 = a little faded so it doesn't take focus
  return <p className="text-sm opacity-60">{status}</p>;
}
