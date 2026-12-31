import { useEffect, useState } from "react";
import { getPartsApi } from "../api/Api";
import Part from "./Part";

const Parts = () => {
  const [parts, setParts] = useState([]);
  useEffect(() => {
    getPartsApi().then((response) => {
      return setParts(response.data);
    });
  }, []);
  return (
    <section className="parts mx-auto max-w-6xl py-10">
      <h2 className="text-center font-medium pb-3 text-2xl md:text-3xl lg:text-4xl">
        Popular Car Spare Parts in UAE
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2">
        {parts.map((part) => (
          <Part key={part.id} partdata={part} />
        ))}
      </div>
    </section>
  );
};

export default Parts;
