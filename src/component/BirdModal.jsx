import React, { useState, useEffect } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const BirdModal = ({ show, handleClose, handleSave, bird }) => {
  const [formData, setFormData] = useState({
    batchNum: "",
    type_broiler: "",
    birthdate: "",
    status: "",
  });

  // Load bird data if editing
  useEffect(() => {
    if (bird) {
      setFormData({
        batchNum: bird.batchNum || "",
        type_broiler: bird.type_broiler || "",
        birthdate: bird.birthdate ? bird.birthdate.slice(0, 10) : "",
        status: bird.status || "",
      });
    } else {
      setFormData({ batchNum: "", type_broiler: "", birthdate: "", status: "" });
    }
  }, [bird]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSave = () => {
    handleSave(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{bird ? "Edit Bird" : "Add Bird"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formBatchNum">
            <Form.Label>Batch Number</Form.Label>
            <Form.Control
              type="text"
              name="batchNum"
              placeholder="Enter batch number"
              value={formData.batchNum}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formTypeBroiler">
            <Form.Label>Type Broiler</Form.Label>
            <Form.Control
              type="text"
              name="type_broiler"
              placeholder="Enter type of broiler"
              value={formData.type_broiler}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBirthdate">
            <Form.Label>Birthdate</Form.Label>
            <Form.Control
              type="date"
              name="birthdate"
              value={formData.birthdate}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formStatus">
            <Form.Label>Status</Form.Label>
            <Form.Control
              type="text"
              name="status"
              placeholder="Enter status"
              value={formData.status}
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
          {bird ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default BirdModal;
