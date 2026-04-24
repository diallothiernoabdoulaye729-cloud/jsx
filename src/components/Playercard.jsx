import React from "react";
import { Card } from "react-bootstrap";

const Playercard = ({ player }) => {
  return (
    <div>
      <Card
        style={{
          width: "18rem",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <img
          style={{ height: 180, objectFit: "cover" }}
          src={player.image}
          alt={player.name}
        />
        <Card.Body>
          <Card.Title>{player.name}</Card.Title>
          <Card.Text>
            <b>Team: </b>
            {player.team}
          </Card.Text>
          <Card.Text>
            <b>Nationality: </b>
            {player.nationality}
          </Card.Text>
          <Card.Text>
            <b>Jersey: </b>
            {player.JerseyNumber}
          </Card.Text>
          <Card.Text>
            <b>Rate: </b>
            {player.rate}
          </Card.Text>

          <Card.Text>
            <b>Age: </b>
            {player.age}
          </Card.Text>
          <Card.Text>
            <b>Sport: </b>
            {player.sport}
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};


Playercard.defaultProps = {
  player: { sport: "Football" },
};

export default Playercard;
