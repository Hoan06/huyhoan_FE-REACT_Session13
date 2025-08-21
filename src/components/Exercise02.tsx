import { Component } from "react";

interface State {
    id: number,
    name: string,
    date: string,
    address: string
}

export default class Exercises01 extends Component<Record<string, never>,State> {
  state: State = {
    id: 1,
    name: "Nguyễn Huy Hoàn",
    date: "20/12/2023",
    address: "Thanh xuân , Hà Nội"
  };

  render() {
    return <div>
        <div>
            Id : {this.state.id}
        </div>
        <div>
            Tên : {this.state.name}
        </div>
        <div>
            Ngày sinh : {this.state.date}
        </div>
        <div>
            Địa chỉ : {this.state.address}
        </div>
    </div>;
  }
}
