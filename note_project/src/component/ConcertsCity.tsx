import React from "react";
import { useParams } from "react-router-dom";

export default function ConcertsCity() {
  const { city } = useParams<{ city: string }>(); // typage TS

  return <h1>Concerts à {city} 🎶</h1>;
}
