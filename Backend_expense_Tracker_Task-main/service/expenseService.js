const Expense = require("../models/expenseSchema")

const addExpense = async (expenseAmount,description,category)=>{
   const result = await Expense.create({expenseAmount,description,category})
   return result
}

const getExpenseService=async()=>{
   const result = await Expense.findAll()
   return result
}

const updateExpenseService =async(id,expenseAmount,description,category)=>{
      await Expense.update({
      expenseAmount,
      description,
      category,
    },
    {
      where: {
        id,
      },
    })
    const response = Expense.findByPk(id)
    return response
}

const deleteDataService =async(id)=>{
  const result= await Expense.destroy({where :{id}})
  return result

}

module.exports ={addExpense,getExpenseService,updateExpenseService,deleteDataService}