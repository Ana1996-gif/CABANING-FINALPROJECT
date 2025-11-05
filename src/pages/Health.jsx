// pages/Health.js
import React, { useState, useEffect } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import HealthTable from "../component/HealthTable";
import HealthModal from "../component/HealthModal";

const Health = () => {
  const [show, setShow] = useState(false);
  const [listOfHealth, setListOfHealth] = useState([]);
  const [selectedHealth, setSelectedHealth] = useState(null);

  const handleClose = () => {
    setShow(false);
    setSelectedHealth(null);
  };
  const handleShow = () => setShow(true);

  const fetchHealth = () => {
    axios
      .get("http://localhost:3005/api/health")
      .then((res) => setListOfHealth(res.data))
      .catch(console.error);
  };

  useEffect(() => fetchHealth(), []);

  const handleSave = (health) => {
    if (selectedHealth) {
      axios
        .put(`http://localhost:3005/api/health/${selectedHealth._id}`, health)
        .then(fetchHealth)
        .catch(console.error);
    } else {
      axios
        .post("http://localhost:3005/api/health", health)
        .then(fetchHealth)
        .catch(console.error);
    }
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3005/api/health/${id}`)
      .then(fetchHealth)
      .catch(console.error);
  };

  const handleUpdate = (health) => {
    setSelectedHealth(health);
    setShow(true);
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Health</Breadcrumb.Item>
      </Breadcrumb>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <Button variant="success" className="mb-3" onClick={handleShow}>
            Add Health Record
          </Button>
        </Col>
      </Row>

      <HealthTable
        data={listOfHealth}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <HealthModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        selectedHealth={selectedHealth}
      />
    </div>
  );
};

export default Health;

