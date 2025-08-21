import { Component } from 'react'

interface Props {
    id: number
    name: string
    price: number
    quantity: number
}

export default class Children_ComptBai5 extends Component<Props> {
  render() {
    return (
      <div>
        <h2>Dữ liệu từ component con : </h2>
        <p>Id : {this.props.id}</p>
        <p>Product name : {this.props.name}</p>
        <p>Price: {this.props.price}</p>
        <p>Quantity: {this.props.quantity}</p>
      </div>
    )
  }
}