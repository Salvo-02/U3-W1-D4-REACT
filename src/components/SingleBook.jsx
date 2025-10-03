import { Component } from "react";
import { Col } from "react-bootstrap";
import Card from "react-bootstrap/Card";
import CommentArea from "./CommentArea";
class SingleBook extends Component {
  state = {
    selected: false,
  };
  render() {
    const { book } = this.props;
    return (
      <Col>
        <Card
          style={{ width: "18rem", cursor: "pointer" }}
          className={this.state.selected ? "border-5 border-danger " : ""}
          onClick={() => this.setState({ selected: !this.state.selected })}
        >
          <Card.Img variant="top" src={book.img} style={{ height: "20rem" }} />
          <Card.Body>
            <Card.Title>{book.title}</Card.Title>
            {this.state.selected && <CommentArea id={book.asin} />}
          </Card.Body>
        </Card>
      </Col>
    );
  }
}
export default SingleBook;
