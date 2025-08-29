import { useEffect, useState } from "react";
import TaskCard from "./TaskCard";

function Rick() {
  const [character, setChar] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character/")
      .then(res => res.json())
      .then(data => setChar(data.results));
  }, []); // 👈 solo al montar

  return (
    <>
    {character.map((e) => (
        <TaskCard key={e.id} title={e.name} description={e.species}/>
    ))}
        </>
  );
}

export default Rick;