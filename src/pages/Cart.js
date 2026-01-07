import React, { useContext } from 'react';
import { Container, ListGroup, Button } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  return (
    <Container className="mt-4">
      <h3>Your Cart</h3>

      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <ListGroup>
          {cartItems.map(item => (
            <ListGroup.Item
              key={item.id}
              className="d-flex justify-content-between"
            >
              {item.name} - ₹{item.price}
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </Container>
  );
};

export default Cart;
