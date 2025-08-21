import { Component } from 'react'

interface User {
    id: number,
    name: string,
    age: number
}

interface State {
    persons: User[]
}

export class Exercise03 extends Component<Record<string, never>,State> {
    constructor(props: Record<string, never>){
        super(props)
        this.state = {
            persons: [
                {
                    id: 1,
                    name: "Hoàn",
                    age: 20
                },
                {
                    id: 2,
                    name: "Dũng",
                    age: 18
                },
                {
                    id: 3,
                    name: "Hưng",
                    age: 19
                },
            ]
        }
    }
  render() {
    return (
      <ol>
          {this.state.persons.map((user) => (
            <li key={user.id}>|
              <strong>{user.name}</strong> | {user.age}
            </li>
          ))}
        </ol>
    )
  }
}
