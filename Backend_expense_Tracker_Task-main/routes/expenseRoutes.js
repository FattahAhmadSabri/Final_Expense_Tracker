const express = require("express");
const { addExpenseController, getExpenseController,udateExpenseController,deleteExpenseController } = require("../controller/expenseController");

const router = express.Router();

router.post("/", addExpenseController);
router.get("/", getExpenseController)
router.patch("/:id",udateExpenseController)
router.delete("/:id",deleteExpenseController)

module.exports = router;
