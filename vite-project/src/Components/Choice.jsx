import React from "react";
import { Text } from "./Sticker.styled";

export class ChoiceFn extends React.Component {
  render() {
    return (
      <Text>{this.props.label}</Text>
    );
  }
}