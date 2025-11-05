import React from "react";
import { Button, Table } from "react-bootstrap";
import { MdEdit, MdDeleteForever } from "react-icons/md";

const SalesTable = ({ data = [], handleDelete, handleUpdate }) => {
  return (
    <Table striped bordered hover responsive variant="dark" className="mt-3">
      <thead>
        <tr>
          <th>#</th>
          <th>ID</th>
          <th>Item Type</th>
          <th>Quantity</th>
          <th>Price</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((sale, index) => (
            <tr key={sale._id || sale.id || index}>
              <td>{index + 1}</td>
              <td>{sale._id || sale.id || "N/A"}</td>
              <td>{sale.itemtype || "N/A"}</td>
              <td>{sale.quantity || "N/A"}</td>
              <td>{sale.price ? `$${sale.price}` : "N/A"}</td>
              <td>
                {sale.date
                  ? new Date(sale.date).toLocaleDateString()
                  : sale.Date
                  ? new Date(sale.Date).toLocaleDateString()
                  : "N/A"}
              </td>
              <td className="text-center">
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleUpdate && handleUpdate(sale)}
                >
                  <MdEdit />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() =>
                    handleDelete && handleDelete(sale._id || sale.id)
                  }
                >
                  <MdDeleteForever />
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="text-center text-muted">
              No sales found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default SalesTable;
