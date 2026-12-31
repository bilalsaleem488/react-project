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
    <>
         <h2 className="text-center text-3xl font-medium">Find Spare Parts by Make</h2>
      {make.map((make) => (
        <Make key={make.id} makedata={make} />
      ))}
    </>
  );
};

export default Makes;
