import { Container, Form, Row } from "react-bootstrap";
import SingleBook from "./SingleBook";
import { Component } from "react";

class BookList extends Component {
  state = {
    search: "",
  };
  render() {
    const { books } = this.props;
    return (
      <Container>
        <Form className="mb-3">
          <Form.Label className="fs-3">Search</Form.Label>
          <Form.Control type="text" placeholder="Cerca il libro..." value={this.state.search} onChange={(e) => this.setState({ search: e.target.value })} />
        </Form>
        <Row className="gap-3">
          {books
            .filter((book) => book.title.toLowerCase().includes(this.state.search.toLocaleLowerCase()))
            .map((book) => (
              <SingleBook key={book.asin} book={book} />
            ))}
          ;
        </Row>
      </Container>
    );
  }
}

export default BookList;
