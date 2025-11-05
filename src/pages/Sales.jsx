// pages/Sales.js
import React, { useState, useEffect } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import SalesTable from "../component/SalesTable";
import SalesModal from "../component/SalesModal";

const Sales = () => {
  const [show, setShow] = useState(false);
  const [listOfSales, setListOfSales] = useState([]);
  const [selectedSale, setSelectedSale] = useState(null);

  const handleClose = () => {
    setShow(false);
    setSelectedSale(null);
  };
  const handleShow = () => setShow(true);

  const fetchSales = () => {
    axios
      .get("http://localhost:3005/api/sales")
      .then((res) => setListOfSales(res.data))
      .catch(console.error);
  };

  useEffect(() => fetchSales(), []);

  const handleSave = (sale) => {
    if (selectedSale) {
      axios
        .put(`http://localhost:3005/api/sales/${selectedSale._id}`, sale)
        .then(fetchSales)
        .catch(console.error);
    } else {
      axios
        .post("http://localhost:3005/api/sales", sale)
        .then(fetchSales)
        .catch(console.error);
    }
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3005/api/sales/${id}`)
      .then(fetchSales)
      .catch(console.error);
  };

  const handleUpdate = (sale) => {
    setSelectedSale(sale);
    setShow(true);
  };

  return (
    <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Sales</Breadcrumb.Item>
      </Breadcrumb>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <Button variant="success" className="mb-3" onClick={handleShow}>
            Add Sale
          </Button>
        </Col>
      </Row>

      <SalesTable
        data={listOfSales}
        handleDelete={handleDelete}
        handleUpdate={handleUpdate}
      />

      <SalesModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        selectedSale={selectedSale}
      />
    </div>
  );
};

export default Sales;
