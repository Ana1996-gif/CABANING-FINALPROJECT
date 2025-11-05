import React from "react";
import { Button, Table } from "react-bootstrap";
import { MdEdit, MdDeleteForever } from "react-icons/md";

const BirdTable = ({ data = [], handleDelete, handleEdit }) => {
  return (
    <Table striped bordered hover responsive variant="dark" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>ID</th>
          <th>Batch Number</th>
          <th>Broiler Type</th>
          <th>Birth Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((bird, index) => (
            <tr key={bird._id || bird.id || index}>
              <td>{index + 1}</td>
              <td>{bird._id || bird.id}</td>
              <td>{bird.batchNum || "N/A"}</td>
              <td>{bird.type_broiler || "N/A"}</td>
              <td>
                {bird.birthdate
                  ? new Date(bird.birthdate).toLocaleDateString()
                  : "N/A"}
              </td>
              <td>{bird.status || "N/A"}</td>
              <td className="text-center">
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleEdit(bird)}
                >
                  <MdEdit />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(bird._id || bird.id)}
                >
                  <MdDeleteForever />
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="text-center text-muted">
              No birds found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default BirdTable;
