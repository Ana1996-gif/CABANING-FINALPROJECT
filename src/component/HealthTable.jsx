import React from "react";
import { Button, Table } from "react-bootstrap";
import { MdEdit, MdDeleteForever } from "react-icons/md";

const HealthTable = ({ data = [], handleDelete, handleUpdate }) => {
  return (
    <Table striped bordered hover responsive variant="dark" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>ID</th>
          <th>Bird ID</th>
          <th>Type of Immunization</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((health, index) => (
            <tr key={health._id || health.id || index}>
              <td>{index + 1}</td>
              <td>{health._id || health.id || "N/A"}</td>
              <td>{health.bird_id || "N/A"}</td>
              <td>{health.type_immunize || "N/A"}</td>
              <td className="text-center">
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleUpdate && handleUpdate(health)}
                >
                  <MdEdit />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    handleDelete && handleDelete(health._id || health.id)
                  }
                >
                  <MdDeleteForever />
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" className="text-center text-muted">
              No health records found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default HealthTable;
