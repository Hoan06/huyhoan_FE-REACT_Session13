import { Component } from "react";

interface State {
  name: string;
}

export default class Exercises01 extends Component<Record<string, never>,State> {
  state: State = {
    name: "Nguyễn Huy Hoàn",
  };

  render() {
    return <div>{this.state.name}</div>;
  }
}
