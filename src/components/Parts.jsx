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
    <>
      {parts.map((part) => (
        <Part key={part.id} partdata={part} />
      ))}
    </>
  );
};

export default Parts;
