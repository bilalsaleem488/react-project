import { useEffect, useState } from "react";
import { getPartsApi } from "../api/Api";
import Part from "./Part";

const Parts = () => {
  const [parts, setParts] = useState([]);
  useEffect(() => {
    getPartsApi().then((response) => {
      console.log("Parts api response is", response);
      return setParts(response.data);
    });
  }, []);
  return (
    <section className="parts">
      <h2 className="text-center text-3xl font-medium">
        Popular Car Spare Parts in UAE
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 p-4 md:grid-cols-4">
        {parts.map((part) => (
          <Part key={part.id} partdata={part} />
        ))}
      </div>
    </section>
  );
};

export default Parts;
