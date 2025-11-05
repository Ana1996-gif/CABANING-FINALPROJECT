import React from "react";
import { Button, Table } from "react-bootstrap";
import { MdEdit, MdDeleteForever } from "react-icons/md";

const FeedTable = ({ data = [], handleDelete, handleUpdate }) => {
  return (
    <Table striped bordered hover responsive variant="dark" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>ID</th>
          <th>Feed Type</th>
          <th>Feed Content</th>
          <th>Feed Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((feed, index) => (
            <tr key={feed._id || feed.id || index}>
              <td>{index + 1}</td>
              <td>{feed._id || feed.id || "N/A"}</td>
              <td>{feed.feedtype || feed.type || "N/A"}</td>
              <td>{feed.content || "N/A"}</td>
              <td>
                {feed.date
                  ? new Date(feed.date).toLocaleDateString()
                  : "N/A"}
              </td>
              <td className="text-center">
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleUpdate && handleUpdate(feed)}
                >
                  <MdEdit />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    handleDelete && handleDelete(feed._id || feed.id)
                  }
                >
                  <MdDeleteForever />
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center text-muted">
              No feeds found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default FeedTable;
