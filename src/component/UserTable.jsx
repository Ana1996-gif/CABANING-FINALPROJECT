import React from "react";
import { Button, Table } from "react-bootstrap";
import { MdEdit, MdDeleteForever } from "react-icons/md";

const UserTable = ({ data = [], handleDelete, handleUpdate }) => {
  return (
    <Table striped bordered hover responsive variant="dark" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>ID</th>
          <th>Name</th>
          <th>Password</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((user, index) => (
            <tr key={user._id || user.id || index}>
              <td>{index + 1}</td>
              <td>{user._id || user.id || "N/A"}</td>
              <td>{user.name || "N/A"}</td>
              <td>{user.password || "N/A"}</td>
              <td>{user.role || "N/A"}</td>
              <td className="text-center">
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleUpdate && handleUpdate(user)}
                >
                  <MdEdit />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    handleDelete && handleDelete(user._id || user.id)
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
              No users found.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default UserTable;
