//document.getElementById("text").textContent = "Skälby! Eller hur ?";


// core variables
let count= 0;
let increaseperclick = 200;

// references
const p = document.getElementById("text");
const button0 = document.getElementById("button0");

p.textContent = p.textContent.replace("Hello world! This is HTML5 Boilerplate." , "Skälby");
//Events
button0.addEventListener("click", () => {
  //document.getElementById("text").textContent = "Skälby!";
  changetext();
  increasenumber();
  updatenumber();
});

//functions
function increasenumber(){
  count +=increaseperclick;
}
function updatenumber(){
  p.innerText = count.toString();
}
function changetext(){
  button0.innerText=  "Hjälp";
}

console.log(count);
