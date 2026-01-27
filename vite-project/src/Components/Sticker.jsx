import React from "react";
import { Item } from "./Sticker.styled";

export class Sticker extends React.Component {
  render() {
    const { img, label, onClick } = this.props;
    return (
      <Item onClick={() => onClick(label)} style={{ cursor: "pointer" }}>
        <img src={img} alt={label} />
        <h2>{label}</h2>
      </Item>
    );
  }
}
