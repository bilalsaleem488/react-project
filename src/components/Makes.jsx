import { useEffect, useState } from "react";
import { getMakesApi } from "../api/Api";
import Make from "./Make";

const Makes = () => {
  const [make, getMakes] = useState([]);
  useEffect(() => {
    getMakesApi().then((response) => {
      return getMakes(response.data);
    });
  }, []);
  return (
    <section className="make mx-auto max-w-6xl py-10">
      <h2 className="text-center font-medium pb-3 text-2xl md:text-3xl lg:text-4xl">
        Find Spare Parts by Make
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4 sm:grid-cols-2">
        {make.map((make) => (
          <Make key={make.id} makedata={make} />
        ))}
      </div>
    </section>
  );
};

export default Makes;
