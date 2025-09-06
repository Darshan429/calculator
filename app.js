

const curdisplay = document.querySelector('.currentdisplay');
const prevdisplay = document.querySelector('.prevdisplay');
const dlt = document.querySelector('.delete');
const  cls = document.querySelector('.clear');
const num = document.querySelectorAll('.number');
const eql = document.querySelector('.equal');
const op = document.querySelectorAll('.operator');

//eventListeners

num.forEach((number) => {
    number.addEventListener('click' , ()=>{
        appendNumber(number.innerText);
    });
});

// Make all buttons blink on click
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.add('blink');

    // remove class after animation ends so it can re-trigger
    setTimeout(() => {
      btn.classList.remove('blink');
    }, 100); // matches animation duration
  });
});


op.forEach((operand) => {
    operand.addEventListener('click' , ()=>{
        chooseOperation(operand.innerText);
    });
});

cls.addEventListener('click' , ()=>{
    clearDisplay();
});

dlt.addEventListener('click' , () =>{
    curdisplay.innerText = curdisplay.innerText.slice(0,-1);
});

eql.addEventListener('click' , ()=>{
    compute();
    prevdisplay.innerText="";
});


//operation performing
function compute(){
    let result;
    const previousValue = parseFloat(prevdisplay.innerText);
    const curValue = parseFloat(curdisplay.innerText);

    if (isNaN(previousValue) || isNaN(curValue)) return;

    switch (operation){
        case "+": 
                result = previousValue + curValue ;
                break;

        case "-": 
                result = previousValue - curValue ;
                break;

        case "*": 
                result = previousValue * curValue ;
                break;

        case "/": 
                result = previousValue / curValue ;
                break;
            
        default : return ;
    }

    curdisplay.innerText = result;
}

//functions

function clearDisplay(){
    curdisplay.innerText="";
    prevdisplay.innerText="";
}

function appendNumber(number){
    if(number == '.' && curdisplay.innerText.includes('.')) return;
    curdisplay.innerText += number;
}

function chooseOperation(operand){
    if(curdisplay.innerText==='') return;
    if(prevdisplay.innerText!==""){
    compute();
    }
    operation = operand;
    prevdisplay.innerText = curdisplay.innerText;
    curdisplay.innerText = "";
}


