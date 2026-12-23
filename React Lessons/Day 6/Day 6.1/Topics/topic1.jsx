import { useEffect, useState } from "react";

export default function ApiRequestStates() {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((response) => {
        if (!response.ok) throw new Error("The request did not succeed.");
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <section>
      <h2>Day 6.1 - API Request States</h2>
      <p>{status === "loading" ? "Loading..." : status === "success" ? "Data loaded." : "Request failed."}</p>
    </section>
  );
}
