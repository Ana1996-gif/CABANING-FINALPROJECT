import React, { useState, useEffect } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import BirdTable from "../component/BirdTable";
import BirdModal from "../component/BirdModal";

const Bird = () => {
  const [showModal, setShowModal] = useState(false);
  const [birds, setBirds] = useState([]);
  const [selectedBird, setSelectedBird] = useState(null);

  // Fetch all birds
  const fetchBirds = async () => {
    try {
      const res = await axios.get("http://localhost:3005/api/bird");
      setBirds(res.data);
    } catch (err) {
      console.error("Error fetching birds:", err);
    }
  };

  useEffect(() => {
    fetchBirds();
  }, []);

  // Show modal for add
  const handleAdd = () => {
    setSelectedBird(null); // clear selection
    setShowModal(true);
  };

  // Show modal for edit
  const handleEdit = (bird) => {
    setSelectedBird(bird);
    setShowModal(true);
  };

  // Close modal
  const handleClose = () => {
    setShowModal(false);
    setSelectedBird(null);
  };

  // Save bird (add or edit)
  const handleSave = async (birdData) => {
    try {
      if (selectedBird) {
        // Edit
        await axios.put(
          `http://localhost:3005/api/bird/${selectedBird.id || selectedBird._id}`,
          birdData
        );
      } else {
        // Add
        await axios.post("http://localhost:3005/api/bird", birdData);
      }
      fetchBirds(); // refresh table
      handleClose(); // close modal after success
    } catch (err) {
      console.error("Error saving bird:", err);
    }
  };

  // Delete bird
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3005/api/bird/${id}`);
      fetchBirds();
    } catch (err) {
      console.error("Error deleting bird:", err);
    }
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Bird</Breadcrumb.Item>
      </Breadcrumb>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <Button variant="success" className="mb-3" onClick={handleAdd}>
            Add Bird
          </Button>
        </Col>
      </Row>

      <BirdTable
        data={birds}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />

      <BirdModal
        show={showModal}
        handleClose={handleClose}
        handleSave={handleSave}
        bird={selectedBird}
      />
    </div>
  );
};

export default Bird;

