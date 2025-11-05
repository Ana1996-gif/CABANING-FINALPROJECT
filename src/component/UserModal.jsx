import React, { useState, useEffect } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const UserModal = ({ show, handleClose, handleSave, selectedUser }) => {
  const [user, setUser] = useState({
    name: "",
    password: "",
    role: "",
  });

  // Load selected user data when editing
  useEffect(() => {
    if (selectedUser) {
      setUser({
        name: selectedUser.name || "",
        password: selectedUser.password || "",
        role: selectedUser.role || "",
      });
    } else {
      setUser({ name: "", password: "", role: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const onSave = () => {
    handleSave(user);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{selectedUser ? "Edit User" : "Add User"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formUserName">
            <Form.Label>User Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter user name"
              value={user.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Enter password"
              value={user.password}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formRole">
            <Form.Label>Role</Form.Label>
            <Form.Control
              type="text"
              name="role"
              placeholder="Enter user role"
              value={user.role}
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
          {selectedUser ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UserModal;


