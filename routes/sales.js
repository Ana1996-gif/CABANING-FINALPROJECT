const express = require('express');
const router = express.Router();
//import model
const { Sales } = require("../models");
//routes
//add new user
router.post('/new', async (req, res) => {
  try {
    //add new sales
    const sales = req.body; 
    await Sales.create(sales);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new sales",
      error,
    });
  }
});
//get all sales
router.get('/', async (req, res) => {
  try {
    const listOfSales = await Sales.findAll();
    res.status(200).json(listOfSales);
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while retrieving sales data",
      error,
    });
  }
});
// update Sales
router.put("/:id", async (req,res)=> {
  try{
    //ger the id 
    const id = req.params.id;
    const {quantity,sales_price,sales_date,payment} =req.body;
    const updateSales = await Sales.update (
      {
        quantity:quantity,
        sales_price:sales_price,
        sales_date:sales_date,
        payment:payment,
      },
      {where:{id: id}}
    );
    res.status(200).send({
      message:"succesfully update",
      data: updateSales,
    });
  }catch (error) {
  res.status(500).send({
    message:"an error accured when updating Salesrecord",
    error,
  })
  }
});
//delet Transactuion
router.delete("/:id", async (req,res) => {
  try{
    const id =req.params.id;
    const delSales = await Sales. destroy({
      wher:{id:id},
    });
    res.status(200).send({
      message:"deleted sucssesfulluy",
      annotation: delSales,
    });
  }catch (error) {
    res.status(500).send({
      message:"an error accured while deleting translation data",
      error,
    });
  }
});
module.exports = router;