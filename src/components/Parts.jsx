import { useEffect, useState } from "react";
import { getPartsApi } from "../api/Api";

const Parts = () => {
  const [parts, setParts] = useState([]);
  useEffect(() => {
    getPartsApi().then((response) => {
      console.log(response);
      return setParts(response.data);
    });
  }, []);
  return (
    <>
      {parts.map((part) => (
        <h1 key={part.id}>{part.part}</h1>
      ))}
    </>
  );
};

export default Parts;
