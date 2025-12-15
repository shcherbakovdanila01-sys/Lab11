import React from "react";

const PersonCard = ({ name, avatar, phone, email }) => {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{name}</h3>
      <img src={avatar} alt={name} width="100" />
      <p>Телефон: {phone}</p>
      <p>Email: {email}</p>
    </div>
  );
};

export default PersonCard;
