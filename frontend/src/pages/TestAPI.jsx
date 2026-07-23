import { useEffect } from "react";
import api from "../services/api";

export default function TestAPI() {
  useEffect(() => {
    api
      .get("/packages/")
      .then((res) => {
        console.log("Packages:", res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold">Testing API...</h1>
    </div>
  );
}