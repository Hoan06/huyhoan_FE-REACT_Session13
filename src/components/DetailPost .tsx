import { Component } from 'react'

interface Post {
    id: number
    title: string
    content: string
    author: string
}

interface Props {
    post: Post;
}

export class DetailPost  extends Component<Props> {
  render() {
    const { title, content, author } = this.props.post;
    return (
       <div style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px", borderRadius: "8px" }}>
        <h3>Id : {this.props.post.id}</h3>
        <h3>{title}</h3>
        <p>{content}</p>
        <small><b>Tác giả:</b> {author}</small>
      </div>
    )
  }
}
