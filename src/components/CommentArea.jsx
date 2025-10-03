import { Component } from "react";
import { Col, Container, ListGroup, Row } from "react-bootstrap";

class CommentArea extends Component {
  state = {
    comments: [],
  };

  fetchCommentArea = async () => {
    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/comments/${this.props.id}`, {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGQ2YTVjZjdiZDZhMzAwMTUxN2ZlMzgiLCJpYXQiOjE3NTk0MDc4OTMsImV4cCI6MTc2MDYxNzQ5M30.qtpwAAuoQZHXr8thl31LbV71vkbBw-dyXf0_7_JyvFA",
        },
      });
      if (response.ok) {
        const comments = await response.json();
        this.setState({ comments });
      } else {
        throw new Error("Non siamo riusciti a reperire i commenti");
      }
    } catch (error) {
      console.log(error);
    }
  };

  componentDidMount() {
    this.fetchCommentArea();
  }
  render() {
    return (
      <ListGroup>
        {this.state.comments.map((comment) => (
          <ListGroup.Item className="d-flex align-items-center gap-1" key={comment._id}>
            <p> {comment.comment}</p>
            <p>{comment.rate}</p>
          </ListGroup.Item>
        ))}
      </ListGroup>
    );
  }
}
export default CommentArea;
