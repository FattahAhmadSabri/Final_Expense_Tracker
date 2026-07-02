const api = "http://localhost:4000/expense";

let editId = null;

const handleSubmit = async (event) => {
  event.preventDefault();

  const expenseAmount = event.target.expenseamount.value;
  const description = event.target.description.value;
  const category = event.target.Choose_a_category.value;

  try {
    if (editId) {
      await axios.patch(`${api}/${editId}`, {
        expenseAmount,
        description,
        category,
      });

      editId = null;
    } else {
      await axios.post(api, {
        expenseAmount,
        description,
        category,
      });
    }

    event.target.reset();
    await display();
  } catch (error) {
    console.log(error);
  }
};

const display = async () => {
  try {
    const response = await axios.get(api);

    const ul = document.querySelector("ul");
    ul.innerHTML = "";

    response.data.data.forEach((expense) => {
      displayData(expense);
    });
  } catch (error) {
    console.log(error);
  }
};

const displayData = (obj) => {
  const ul = document.querySelector("ul");

  const li = document.createElement("li");
  li.style.display = "flex";
  li.style.gap = "10px";
  li.style.marginBottom = "10px";

  li.textContent = `${obj.expenseAmount} - ${obj.category} - ${obj.description}`;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete Expense";

  deleteButton.addEventListener("click", () => {
    deleteExpense(obj.id);
  });

  const editButton = document.createElement("button");
  editButton.textContent = "Edit Expense";

  editButton.addEventListener("click", () => {
    editExpense(obj);
  });

  li.appendChild(deleteButton);
  li.appendChild(editButton);

  ul.appendChild(li);
};

const deleteExpense = async (id) => {
  try {
    await axios.delete(`${api}/${id}`);
    display();
  } catch (error) {
    console.log(error);
  }
};

const editExpense = (obj) => {
  document.querySelector('[name="expenseamount"]').value = obj.expenseAmount;

  document.querySelector('[name="Choose_a_category"]').value = obj.category;

  document.querySelector('[name="description"]').value = obj.description;

  editId = obj.id;
};

window.onload = () => {
  display();
};
