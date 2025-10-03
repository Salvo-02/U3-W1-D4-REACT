import { Component } from "react";
import { ListGroup } from "react-bootstrap";

class CommentList extends Component {
  render() {
    const { comments } = this.props;
    return (
      <ListGroup>
        {comments.map((comment) => (
          <ListGroup.Item className="d-flex align-items-center gap-1" key={comment._id}>
            <p> {comment.comment}</p>
            <p>{comment.rate}</p>
          </ListGroup.Item>
        ))}
      </ListGroup>
    );
  }
}
