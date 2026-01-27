import React from "react";
import { Sticker } from "./Sticker";
import { ChoiceFn } from "./Choice";
import { List } from "./Sticker.styled";

export class StickerFn extends React.Component {
  state = {
    label: "",
  };

  handleClick = (label) => {
    this.setState({ label: label });
  };

  render() {
    return (
      <>
        <List>
          {this.props.data.map(({ img, label }) => (
            <Sticker img={img} label={label} onClick={this.handleClick} />
          ))}
        </List>
        <ChoiceFn label={this.state.label} />
      </>
    );
  }
}
