import React, { useState, useEffect } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const SalesModal = ({ show, handleClose, handleSave, selectedSale }) => {
  const [sale, setSale] = useState({
    itemtype: "",
    quantity: "",
    price: "",
    date: "",
  });

  // Load selected sale data if editing
  useEffect(() => {
    if (selectedSale) {
      setSale({
        itemtype: selectedSale.itemtype || "",
        quantity: selectedSale.quantity || "",
        price: selectedSale.price || "",
        date: selectedSale.date ? selectedSale.date.slice(0, 10) : "",
      });
    } else {
      setSale({ itemtype: "", quantity: "", price: "", date: "" });
    }
  }, [selectedSale]);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSale((prev) => ({ ...prev, [name]: value }));
  };

  // Handle save
  const onSave = () => {
    handleSave(sale);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{selectedSale ? "Edit Sale" : "Add Sale"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formItemType">
            <Form.Label>Item Type</Form.Label>
            <Form.Control
              type="text"
              name="itemtype"
              placeholder="Enter item type"
              value={sale.itemtype}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formQuantity">
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              name="quantity"
              placeholder="Enter quantity"
              value={sale.quantity}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPrice">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              name="price"
              placeholder="Enter price"
              value={sale.price}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formDate">
            <Form.Label>Sale Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={sale.date}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={onSave}>
          {selectedSale ? "Update Sale" : "Save Sale"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SalesModal;


