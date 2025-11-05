// pages/User.js
import React, { useState, useEffect } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import UserTable from "../component/UserTable";
import UserModal from "../component/UserModal";

const User = () => {
  const [show, setShow] = useState(false);
  const [listOfUsers, setListOfUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleClose = () => {
    setShow(false);
    setSelectedUser(null);
  };
  const handleShow = () => setShow(true);

  const fetchUsers = () => {
    axios
      .get("http://localhost:3005/api/user")
      .then((res) => setListOfUsers(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => fetchUsers(), []);

  const handleSave = (user) => {
    if (selectedUser) {
      axios
        .put(`http://localhost:3005/api/user/${selectedUser._id}`, user)
        .then(fetchUsers)
        .catch(console.error);
    } else {
      axios
        .post("http://localhost:3005/api/user", user)
        .then(fetchUsers)
        .catch(console.error);
    }
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3005/api/user/${id}`)
      .then(fetchUsers)
      .catch(console.error);
  };

  const handleUpdate = (user) => {
    setSelectedUser(user);
    setShow(true);
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>User</Breadcrumb.Item>
      </Breadcrumb>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <Button variant="success" className="mb-3" onClick={handleShow}>
            Add User
          </Button>
        </Col>
      </Row>

      <UserTable
        data={listOfUsers}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <UserModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        selectedUser={selectedUser}
      />
    </div>
  );
};

export default User;
