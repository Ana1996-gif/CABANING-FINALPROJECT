// pages/Feed.js
import React, { useState, useEffect } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import FeedTable from "../component/FeedTable";
import FeedModal from "../component/FeedModal";

const Feed = () => {
  const [show, setShow] = useState(false);
  const [listOfFeed, setListOfFeed] = useState([]);
  const [selectedFeed, setSelectedFeed] = useState(null);

  const handleClose = () => {
    setShow(false);
    setSelectedFeed(null);
  };
  const handleShow = () => setShow(true);

  const fetchFeed = () => {
    axios
      .get("http://localhost:3005/api/feed")
      .then((res) => setListOfFeed(res.data))
      .catch(console.error);
  };

  useEffect(() => fetchFeed(), []);

  const handleSave = (feed) => {
    if (selectedFeed) {
      axios
        .put(`http://localhost:3005/api/feed/${selectedFeed._id}`, feed)
        .then(fetchFeed)
        .catch(console.error);
    } else {
      axios
        .post("http://localhost:3005/api/feed", feed)
        .then(fetchFeed)
        .catch(console.error);
    }
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3005/api/feed/${id}`)
      .then(fetchFeed)
      .catch(console.error);
  };

  const handleUpdate = (feed) => {
    setSelectedFeed(feed);
    setShow(true);
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Feed</Breadcrumb.Item>
      </Breadcrumb>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <Button variant="success" className="mb-3" onClick={handleShow}>
            Add Feed Record
          </Button>
        </Col>
      </Row>

      <FeedTable
        data={listOfFeed}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <FeedModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        selectedFeed={selectedFeed}
      />
    </div>
  );
};

export default Feed;

