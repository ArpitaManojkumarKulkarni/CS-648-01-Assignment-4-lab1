"use strict";

// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
const form = document.getElementById("addForm");
const empTable = document.getElementById("employees");
const empCountOutput = document.getElementById("empCount");

// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let count = 0;
empCountOutput.textContent = count;

// OPTIONAL UX: prevent typing non-digits in ID and Extension
const idField = document.getElementById("id");
const extField = document.getElementById("extension");

idField.addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, ""); 
});

extField.addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, ""); 
});

// ADD EMPLOYEE
form.addEventListener("submit", (e) => {
  // PREVENT FORM SUBMISSION
  e.preventDefault();

  // GET THE VALUES FROM THE TEXT BOXES
  const id = idField.value.trim();
  const name = document.getElementById("name").value.trim();
  const ext = extField.value.trim();
  const email = document.getElementById("email").value.trim();
  const dept = document.getElementById("department").value;

  // VALIDATE ID (exactly 8 digits) and EXT (exactly 4 digits)
  const idPattern = /^[0-9]{8}$/;
  const extPattern = /^[0-9]{4}$/;

  if (!idPattern.test(id)) {
    alert("Employee ID must be exactly 8 numeric digits.");
    idField.focus();
    return;
  }

  if (!extPattern.test(ext)) {
    alert("Extension must be exactly 4 numeric digits.");
    extField.focus();
    return;
  }

  // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
  const row = empTable.insertRow();

  // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
  const cellID = row.insertCell();
  const cellName = row.insertCell();
  const cellExt = row.insertCell();
  const cellEmail = row.insertCell();
  const cellDept = row.insertCell();
  const cellDelete = row.insertCell();

  // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
  cellID.appendChild(document.createTextNode(id));
  cellName.appendChild(document.createTextNode(name));
  cellExt.appendChild(document.createTextNode(ext));
  cellEmail.appendChild(document.createTextNode(email));
  cellDept.appendChild(document.createTextNode(dept));

  // CREATE THE DELETE BUTTON
  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "btn btn-danger btn-sm";
  delBtn.textContent = "Delete";
  cellDelete.appendChild(delBtn);

  // RESET THE FORM
  form.reset();

  // SET FOCUS BACK TO THE ID TEXT BOX
  idField.focus();

  // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
  count++;
  empCountOutput.textContent = count;
});

// DELETE EMPLOYEE (event delegation)
empTable.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON" && e.target.textContent === "Delete") {
    const ok = confirm("Are you sure you want to delete this employee?");
    if (!ok) return;

    const row = e.target.closest("tr");
    if (!row || row.rowIndex === 0) return; 

    empTable.deleteRow(row.rowIndex);

    count--;
    empCountOutput.textContent = count;
  }
});