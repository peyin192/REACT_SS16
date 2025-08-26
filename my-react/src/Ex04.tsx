import { Component } from "react";

type Props = {};
type State = {
  count: number;
};

export default class ClickCounter extends Component<Props, State> {
  state: State = {
    count: 0,
  };

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <h2>Số lần click: {this.state.count}</h2>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    );
  }
}
