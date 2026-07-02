const { addExpense,getExpenseService,updateExpenseService,deleteDataService } = require("../service/expenseService");

const {
  successResponse,
  errorResponse,
} = require("../middleware/responseHandling");

const addExpenseController = (req, res) => {
  try {
    const { expenseAmount, description, category } = req.body;
    const response = addExpense(expenseAmount, description, category);
    return successResponse(
      res,
      `${expenseAmount} added successfully`,
      response,
      201,
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

const getExpenseController=async(req,res)=>{
   try {
     const response = await getExpenseService()
    return successResponse(
      res,
      `list of data`,
      response,
      200,
    );
   } catch (error) {
    return errorResponse(res, error.message, 500);
   }
}

const udateExpenseController = async(req,res)=>{
    try {
        const {id} = req.params
        const {expenseAmount,description,category} = req.body
        const response = await updateExpenseService(id,expenseAmount,description,category)
        return successResponse(
      res,
      `Updated data`,
      response,
      200,
    );
    } catch (error) {
    return errorResponse(res, error.message, 500);
        
    }
}

const deleteExpenseController=async(req,res)=>{
    try {
        const {id} =req.params
        const response = await deleteDataService(id)
      return  successResponse(
      res,
      `${id} delete permanenetly`,
      response,
      200,
    );
    } catch (error) {
        return errorResponse(res, error.message, 500);
    }
}

module.exports = { addExpenseController,getExpenseController,udateExpenseController,deleteExpenseController };
