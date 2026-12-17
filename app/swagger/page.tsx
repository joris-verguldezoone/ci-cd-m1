"use client";

import { useEffect, useState } from "react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function SwaggerPage() {
  const [spec, setSpec] = useState(null);

  useEffect(() => {
    fetch("/api/swagger")
      .then((res) => res.json())
      .then((data) => setSpec(data));
  }, []);

  if (!spec) {
    return <div className="flex justify-center items-center h-screen bg-zinc-950 text-white">Loading Swagger UI...</div>;
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 p-6">
      <div className="max-w-6xl mx-auto mb-6">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">API Documentation & Database Inspector</h1>
        <p className="text-sm text-zinc-500">Consult all available endpoints and database table schemas.</p>
      </div>
      <SwaggerUI spec={spec} />
    </div>
  );
}
