"use client";
import { useEffect, useState } from "react";
export default function useFetch(url) {
  const [state, setState] = useState({ data: null, error: "", loading: true });
  useEffect(() => {
    fetch(url)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((data) => setState({ data, error: "", loading: false }))
      .catch(() => setState({ data: null, error: "Could not load. Please refresh the page.", loading: false }));
  }, [url]);
  return state;
}
