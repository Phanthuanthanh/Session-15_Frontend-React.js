import { Component } from "react";

interface DetailPostProps {
  id: number;
  title: string;
  content: string;
  author: string;
}

class DetailPost extends Component<DetailPostProps> {
  render() {
    const { id, title, content, author } = this.props;

    return (
      <div>
        <h3>
        <p>ID: {id}</p>
        <p>Title: {title}</p>
        <p>Content: {content}</p>
        <p>Author: {author}</p>
        <hr />
        </h3>
      </div>
    );
  }
}

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface ListPostState {
  posts: Post[];
}

class ListPost extends Component<Record<string,never>, ListPostState> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      posts: [
        { id: 1, title: "React", content: "React JS", author: "Admin" },
        { id: 2, title: "TypeScript", content: "TypeScript basics", author: "Admin" },
        { id: 3, title: "TypeScript", content: "TypeScript basics", author: "Admin" },
      ],
    };
  }

  render() {
    return (
      <div>
        <h2>Danh sách bài viết</h2>
        {this.state.posts.map(post => (
          <DetailPost
            key={post.id}
            id={post.id}
            title={post.title}
            content={post.content}
            author={post.author}
          />
        ))}
      </div>
    );
  }
}

export default ListPost;
