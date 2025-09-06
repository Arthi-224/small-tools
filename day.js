let firstNumber=null;
let secondNumber=null;
let currentOperation=null;
let displayvalue="";

function updateDisplay(){
    const display=document.getElementById("display");
    display.value=displayvalue;
}
function appendNumber(number){
    displayvalue += number;
    updateDisplay();
}
function setOperation(operation){
  if(currentOperation!==null) calculateResult();
   firstNumber=parseFloat(displayvalue);
   currentOperation=operation;
   displayvalue="";
}

function calculateResult(){
    if(currentOperation===null||displayvalue==='')return;
    secondNumber=parseFloat(displayvalue);

   switch (currentOperation) {
    case '+':
        displayvalue = firstNumber + secondNumber;
        break;

    case '-':
        displayvalue = firstNumber - secondNumber;
        break;

    case '*':
        displayvalue = firstNumber * secondNumber;
        break;

    case '/':
        displayvalue = firstNumber / secondNumber;
        break;
   
   }
        currentOperation=null;
        firstNumber=null;
        secondNumber=null;
        updateDisplay();



}
function clearDisplay(){
  displayvalue="";
  currentOperation= null;
  firstNumber=null;
  secondNumber=null;
  updateDisplay();

}