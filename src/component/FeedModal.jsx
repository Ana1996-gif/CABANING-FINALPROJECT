import React, { useState, useEffect } from "react";
import { Button, Modal, Form } from "react-bootstrap";

const FeedModal = ({ show, handleClose, handleSave, selectedFeed }) => {
  const [feed, setFeed] = useState({
    feedtype: "",
    content: "",
    date: "",
  });

  // Load selected feed data if editing
  useEffect(() => {
    if (selectedFeed) {
      setFeed({
        feedtype: selectedFeed.feedtype || selectedFeed.type || "",
        content: selectedFeed.content || "",
        date: selectedFeed.date ? selectedFeed.date.slice(0, 10) : "",
      });
    } else {
      setFeed({ feedtype: "", content: "", date: "" });
    }
  }, [selectedFeed]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeed((prev) => ({ ...prev, [name]: value }));
  };

  // Save data
  const onSave = () => {
    handleSave(feed);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{selectedFeed ? "Edit Feed Record" : "Add Feed Record"}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="formFeedType">
            <Form.Label>Feed Type</Form.Label>
            <Form.Control
              type="text"
              name="feedtype"
              placeholder="Enter feed type"
              value={feed.feedtype}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formContent">
            <Form.Label>Feed Content / Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="content"
              placeholder="Enter feed content or notes"
              value={feed.content}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formDate">
            <Form.Label>Feed Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={feed.date}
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
          {selectedFeed ? "Update Feed" : "Save Feed"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default FeedModal;

