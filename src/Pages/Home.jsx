import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Form, Modal } from "react-bootstrap";
import "../App.css";

const Home = () => {
  const sampleBooks = [
    {
      id: 1,
      title: "Harry Potter and the Philosopher's Stone",
      author: "J. K. Rowling",
      price: 499,
      stock: 12,
      image: "https://covers.openlibrary.org/b/id/7984916-L.jpg",
    },
    {
      id: 2,
      title: "The Hobbit",
      author: "J. R. R. Tolkien",
      price: 399,
      stock: 8,
      image: "https://covers.openlibrary.org/b/id/6979861-L.jpg",
    },
    {
      id: 3,
      title: "The Alchemist",
      author: "Paulo Coelho",
      price: 299,
      stock: 10,
      image: "https://covers.openlibrary.org/b/id/8226191-L.jpg",
    },
    {
      id: 4,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      price: 349,
      stock: 7,
      image: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    },
    {
      id: 5,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      price: 279,
      stock: 9,
      image: "https://covers.openlibrary.org/b/id/8091016-L.jpg",
    },
    {
      id: 6,
      title: "1984",
      author: "George Orwell",
      price: 329,
      stock: 5,
      image: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    },
    {
      id: 7,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      price: 359,
      stock: 6,
      image: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    },
    {
      id: 8,
      title: "The Catcher in the Rye",
      author: "J. D. Salinger",
      price: 299,
      stock: 8,
      image: "https://covers.openlibrary.org/b/id/8231856-L.jpg",
    },
    {
      id: 9,
      title: "Atomic Habits",
      author: "James Clear",
      price: 499,
      stock: 15,
      image: "https://covers.openlibrary.org/b/id/10958365-L.jpg",
    },
    {
      id: 10,
      title: "The Power of Now",
      author: "Eckhart Tolle",
      price: 449,
      stock: 10,
      image: "https://covers.openlibrary.org/b/id/10237761-L.jpg",
    },
  ];

  const [books, setBooks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    stock: "",
    image: "",
  });

  // Load books from localStorage OR load sampleBooks if empty
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const savedBooks = JSON.parse(localStorage.getItem("books"));
    if (savedBooks && savedBooks.length > 0) {
      setBooks(savedBooks);
    } else {
      setBooks(sampleBooks);
      localStorage.setItem("books", JSON.stringify(sampleBooks));
    }
  }, []);

  // Update localStorage whenever book list changes
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const handleShowModal = (book = null) => {
    if (book) {
      setEditingBook(book);
      setFormData({
        title: book.title,
        author: book.author,
        price: book.price,
        stock: book.stock,
        image: book.image,
      });
    } else {
      setEditingBook(null);
      setFormData({
        title: "",
        author: "",
        price: "",
        stock: "",
        image: "",
      });
    }
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formData.title || !formData.author || !formData.price) {
      alert("Please fill all required fields!");
      return;
    }

    if (editingBook) {
      const updatedBooks = books.map((b) =>
        b.id === editingBook.id ? { ...b, ...formData } : b
      );
      setBooks(updatedBooks);
    } else {
      const newBook = { id: Date.now(), ...formData };
      setBooks([...books, newBook]);
    }

    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      setBooks(books.filter((b) => b.id !== id));
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">📚 Bookstore Inventory</h2>

      <div className="text-center mb-3">
        <Button variant="primary" onClick={() => handleShowModal()}>
          + Add New Book
        </Button>
      </div>

      <Row>
        {books.length === 0 ? (
          <p className="text-center">No books found. Add your first one!</p>
        ) : (
          books.map((book) => (
            <Col md={3} sm={6} key={book.id} className="mb-4">
              <Card className="shadow-sm" style={{ height: "100%" }}>
                <Card.Img
                  variant="top"
                  src={
                    book.image ||
                    "https://via.placeholder.com/200x250?text=No+Image"
                  }
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <Card.Body>
                  <Card.Title>{book.title}</Card.Title>

                  <Card.Text>
                    <strong>Author:</strong> {book.author} <br />
                    <strong>Price:</strong> ₹{book.price} <br />
                    <strong>Stock:</strong> {book.stock}
                  </Card.Text>

                  <div className="d-flex justify-content-between">
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={() => handleShowModal(book)}
                    >
                      Edit
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(book.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingBook ? "Edit Book" : "Add Book"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Author</Form.Label>
              <Form.Control
                type="text"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Price (₹)</Form.Label>
              <Form.Control
                type="number"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Stock</Form.Label>
              <Form.Control
                type="number"
                value={formData.stock}
                onChange={(e) =>
                  setFormData({ ...formData, stock: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSave}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Home;
