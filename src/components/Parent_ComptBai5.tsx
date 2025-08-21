import { Component } from 'react'
import Children_ComptBai5 from './Children_ComptBai5'

interface State {
    id: number
    name: string
    price: number
    quantity: number
}

export default class Parent_ComptBai5 extends Component<Record<string,never>,State> {
    state: State = {
        id: 1,
        name: "Bưởi ba roi",
        price: 12000,
        quantity: 6
    }
  render() {
    return (
      <div>
        <Children_ComptBai5 id = {this.state.id} name = {this.state.name} price = {this.state.price} quantity = {this.state.quantity}></Children_ComptBai5>
      </div>
    )
  }
}
