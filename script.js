let expenses = [];
let currentId = 1;

function addExpense(title, amount, category) {

  if (!title || typeof amount !== "number" || amount <= 0 || !category) {
    console.log("Ошибка: некорректный ввод данных");
    return;
  }

  const expense = {
    id: currentId,
    title: title,
    amount: amount,
    category: category
  };

  expenses.push(expense);
  currentId++;

  console.log("Расход добавлен:", expense);
}


function printAllExpenses() {
  if (expenses.length === 0) {
    console.log("Список расходов пуст");
    return;
  }

  console.log("Все расходы:");

  expenses.forEach(exp => {
    console.log(
      `ID: ${exp.id} | ${exp.title} | ${exp.amount} руб. | Категория: ${exp.category}`
    );
  });
}



function getTotalAmount() {
  const total = expenses.reduce((sum, exp) => {
    return sum + exp.amount;
  }, 0);

  console.log("Общая сумма расходов:", total, "руб.");
  return total;
}



function getExpensesByCategory(category) {

  const filtered = expenses.filter(exp => exp.category === category);

  const total = filtered.reduce((sum, exp) => {
    return sum + exp.amount;
  }, 0);

  console.log(`Расходы по категории "${category}":`);
  console.log(filtered);
  console.log("Потрачено:", total, "руб.");

  return filtered;
}


function findExpenseByTitle(searchText) {

  const found = expenses.find(exp =>
    exp.title.toLowerCase().includes(searchText.toLowerCase())
  );

  if (!found) {
    console.log("Ничего не найдено");
    return null;
  }

  console.log("Найден расход:", found);

  
  const extraText = prompt("Добавить дополнительную строку к названию?");

  if (extraText) {
    found.title += " " + extraText;
    console.log("Название обновлено:", found.title);
  }

  return found;
}


function removeExpenseById(id) {

  const index = expenses.findIndex(exp => exp.id === id);

  if (index === -1) {
    console.log("Расход с таким ID не найден");
    return;
  }

  expenses.splice(index, 1);
  console.log("Расход удалён");
}


function getCategoryStatistics() {

  const stats = expenses.reduce((acc, exp) => {

    if (!acc[exp.category]) {
      acc[exp.category] = 0;
    }

    acc[exp.category] += exp.amount;
    return acc;

  }, {});

  console.log("Статистика по категориям:");
  console.log(stats);

  return stats;
}

const expenseTracker = {

  expenses: expenses,

  addExpense: addExpense,

  getTotalAmount: getTotalAmount,

  getExpensesByCategory: getExpensesByCategory,

  findExpenseByTitle: findExpenseByTitle,

  removeExpenseById: removeExpenseById,

  getCategoryStatistics: getCategoryStatistics
};