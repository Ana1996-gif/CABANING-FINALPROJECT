import React, { useState, useEffect } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const HealthModal = ({ show, handleClose, handleSave, selectedHealth }) => {
  const [health, setHealth] = useState({
    bird_id: "",
    type_immunize: "",
    date: "",
  });

  // Load existing health record when editing
  useEffect(() => {
    if (selectedHealth) {
      setHealth({
        bird_id: selectedHealth.bird_id || "",
        type_immunize: selectedHealth.type_immunize || "",
        date: selectedHealth.date ? selectedHealth.date.slice(0, 10) : "",
      });
    } else {
      setHealth({ bird_id: "", type_immunize: "", date: "" });
    }
  }, [selectedHealth]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHealth((prev) => ({ ...prev, [name]: value }));
  };

  const onSave = () => {
    handleSave(health);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {selectedHealth ? "Edit Health Record" : "Add Health Record"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formBirdId">
            <Form.Label>Bird ID</Form.Label>
            <Form.Control
              type="text"
              name="bird_id"
              placeholder="Enter bird ID"
              value={health.bird_id}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formTypeImmunize">
            <Form.Label>Type of Immunization</Form.Label>
            <Form.Control
              type="text"
              name="type_immunize"
              placeholder="Enter immunization type"
              value={health.type_immunize}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formDate">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={health.date}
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
          {selectedHealth ? "Update Record" : "Save Record"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default HealthModal;

