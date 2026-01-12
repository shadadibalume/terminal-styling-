// PROCUREMENT FORM ERROR SIMULATION - MULTIPLE FORMS


// Import Chalk for styled terminal logs
const chalk = require("chalk");


// MULTIPLE PROCUREMENT FORMS

const procurementForms = [
  {
    itemName: "Laptop",
    quantity: 0, // ERROR: quantity must be > 0
    unitPrice: 1200,
    supplierEmail: "cbugiri@student.refactory.academy", // ERROR: invalid email
    approval: true
  },
  {
    itemName: "Printer",
    quantity: 3,
    unitPrice: -150, // ERROR: negative unit price
    supplierEmail: "cbugiri@student.refactory.academy",
    approval: false // ERROR: not approved
  },
  {
    itemName: "", // ERROR: missing item name
    quantity: 2,
    unitPrice: 500,
    supplierEmail: "cbugiri@student.refactory.academy",
    approval: true
  },
  {
    itemName: "Cable Charger",
    quantity: 5,
    unitPrice: 150,
    supplierEmail: "cbugiri@student.refactory.academy",
    approval: true // VALID form
  }
];


// FUNCTION: Validate a single form

function validateForm(form, index) {
  let isValid = true;
  console.log(chalk.blue.bold(`\nValidating Form #${index + 1}`));

  if (!form.itemName || form.itemName.trim() === "") {
    console.error(chalk.red("ERROR: Item name is required"));
    isValid = false;
  }

  if (!form.quantity || form.quantity <= 0) {
    console.error(chalk.red("ERROR: Quantity must be greater than 0"));
    isValid = false;
  }

  if (!form.unitPrice || form.unitPrice <= 0) {
    console.error(chalk.red("ERROR: Unit price must be greater than 0"));
    isValid = false;
  }

  if (!form.supplierEmail || !form.supplierEmail.includes("@")) {
    console.error(chalk.red("ERROR: Supplier email is invalid"));
    isValid = false;
  }

  if (form.approval !== true) {
    console.error(chalk.red("ERROR: Form must be approved"));
    isValid = false;
  }

  return isValid;
}


// FUNCTION: Calculate total cost

function calculateTotal(form) {
  return form.quantity * form.unitPrice;
}


// RUN SIMULATION

console.log(chalk.magenta.bold("==================================="));
console.log(chalk.magenta.bold(" MULTIPLE PROCUREMENT FORM SIMULATION "));
console.log(chalk.magenta.bold("==================================="));

procurementForms.forEach((form, index) => {
  const isValid = validateForm(form, index);

  if (isValid) {
    console.log(chalk.green("SUCCESS: Form is valid!"));
    console.log(chalk.green(`Total cost: $${calculateTotal(form)}`));
  } else {
    console.log(chalk.yellow("WARNING: Form has errors. Please correct them."));
  }
});

console.log(chalk.magenta.bold("==================================="));
console.log(chalk.magenta.bold(" END OF SIMULATION "));
console.log(chalk.magenta.bold("==================================="));
