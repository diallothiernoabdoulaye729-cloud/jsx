import React from "react";
import { players } from "../players";
import Playercard from "./Playercard";

const Playerslist = () => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        padding: "20px",
        justifyContent:"center"
      }}
    >
      {players.map((player) => (
        <Playercard key={player.id} player={player} />
      ))}
    </div>
  );
};

export default Playerslist;
