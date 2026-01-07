import React, { useContext } from 'react';
import { Card, Button, Row, Col, Container } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';

const products = [
  { id: 1, name: 'Laptop', price: 50000 },
  { id: 2, name: 'Phone', price: 20000 },
  { id: 3, name: 'Headphones', price: 2000 }
];

const Products = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <Container className="mt-4">
      <h3>Products</h3>
      <Row>
        {products.map(product => (
          <Col md={4} key={product.id} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{product.name}</Card.Title>
                <Card.Text>₹{product.price}</Card.Text>
                <Button onClick={() => addToCart(product)}>
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Products;
