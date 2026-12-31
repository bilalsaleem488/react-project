import { useEffect, useState } from "react";
import { getMakesApi } from "../api/Api";
import Make from "./Make";

const Makes = () => {
  const [make, getMakes] = useState([]);
  useEffect(() => {
    getMakesApi().then((response) => {
      console.log("Makes api reponse is", response);
      return getMakes(response.data);
    });
  }, []);
  return (
    <section className="make">
      <h2 className="text-center text-3xl font-medium">
        Find Spare Parts by Make
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 p-4 md:grid-cols-4">
        {make.map((make) => (
          <Make key={make.id} makedata={make} />
        ))}
      </div>
    </section>
  );
};

export default Makes;
