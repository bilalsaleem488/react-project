import { useEffect, useState } from "react";
import { getMakesApi } from "../api/Api";

const Makes = () => {
  const [make, getMakes] = useState([]);
  useEffect(() => {
    getMakesApi().then((response) => {
      console.log("Api reponse is", response);
      return getMakes(response.data);
    });
  }, []);
  return (
    <div>
      {make.map((make) => (
        <h1 key={make.id}>{make.make}</h1>
      ))}
    </div>
  );
};

export default Makes;
