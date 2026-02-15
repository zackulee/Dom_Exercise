//  your solutions start here
//  make sure to connect your main.js file with your html 
// happy coding 🧑‍💻


// 1.1 Select element
const sampleElement = document.getElementById("sample1");

// 1.2 Print the element itself
console.log(sampleElement);

// 1.3 Print the content of the element
console.log(sampleElement.textContent);

// question 2 Select using getElementById (NOT querySelector)"
const techList1 = document.getElementById("techCompanies");
console.log(techList1);
// question 2.2 Select using querySelector

const techList2 = document.querySelector("#techCompanies");
console.log(techList2);
//  question 2.3 Count total companies using querySelectorAll

const totalCompanies = document.querySelectorAll("#techCompanies li").length;
console.log("Total companies:", totalCompanies);
// question 2.4 Select all elements with class "red Using querySelectorAll"
const redCompanies1 = document.querySelectorAll(".red");
console.log(redCompanies1);
// question 2.5 Select all elements with class "red Using getElementsByClassName"
const redCompanies2 = document.getElementsByClassName("red");
console.log(redCompanies2);

//  2.6 Create new li element with content "Facebook"
const newCompany = document.createElement("li");
newCompany.textContent = "Facebook";

console.log(newCompany);
// 2.7 Give it class "blue"
newCompany.classList.add("blue");
// 2.8 Append it to Append it next to "Sony" Sony is the last li, so we append to the ul:


const techList = document.getElementById("techCompanies");
techList.appendChild(newCompany);
//2.9 Count how many are blue and display inside blueCompanies div
const blueCount = document.querySelectorAll("#techCompanies .blue").length;

const blueDiv = document.getElementById("blueCompanies");
blueDiv.innerHTML += "<p>Number of blue companies: " + blueCount + "</p>";

//3 Change background color when Yes clicked. Remove when No clicked.
// step 1: create functions to change background color
function addBackground() {
  document.body.style.backgroundColor = "#99ecff";
}

function removeBackground() {
  document.body.style.backgroundColor = "transparent";
}
// step 2: select buttons 
const yesButton = document.getElementById("yes");
const noButton = document.getElementById("No");
// step 3: add event listeners to buttons or attach events
yesButton.addEventListener("click", addBackground);
noButton.addEventListener("click", removeBackground);
//QUESTION 4
const form = document.getElementById("adder");

form.addEventListener("submit", function(event) {

  event.preventDefault(); // stop refresh

  const firstValue = document.querySelector("input[name='first-value']").value;
  const secondValue = document.querySelector("input[name='second-value']").value;

  const num1 = parseFloat(firstValue);
  const num2 = parseFloat(secondValue);

  const resultDiv = document.getElementById("sum");

  if (isNaN(num1) || isNaN(num2)) {
    resultDiv.textContent = "Please enter numerical values only";
  } else {
    const sum = num1 + num2;

    console.log("Sum:", sum); // display on console
    resultDiv.textContent = "Sum: " + sum;
  }

});
/* What Your Teacher Is Testing

This assignment checks if you understand:

getElementById

querySelector

querySelectorAll

createElement

classList

appendChild

addEventListener

form handling

isNaN()

textContent

innerHTM */





