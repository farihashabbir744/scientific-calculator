function getValue(buttonValue) {
    var input = document.getElementById("inputfield");

    input.value += buttonValue;
}

function cos(form) {
    form.display.value = Math.cos(form.display.value);
}

function sin(form) {
    form.display.value = Math.sin(form.display.value);
}

function tan(form) {
    form.display.value = Math.tan(form.display.value);
}

function sqrt(form) {
    form.display.value = Math.sqrt(form.display.value);
}

function ln(form) {
    form.display.value = Math.ln(form.display.value);
}

function exp(form) {
    form.display.value = Math.exp(form.display.value);
}

function changeSign(input) {
   if( input.value.substring(0, 1) == "-" ) {
    input.value = input.value.substring(1, input.value.length);
   }else{
    input.value = "-" + input.value;
   }
}

 function equal() {
    var input = document.getElementById("inputfield");
  
    if (!input.value) {
      input.value = "syntax error";
    } else {
      input.value = eval(input.value);
    }
  }

  function clearAll() {
    var input = document.getElementById("inputfield");
  
    input.value = "";
  }

   function deleteChar() {
    var input = document.getElementById("inputfield");
  
    input.value = input.value.slice(0, -1);
  }
// Trigonometric functions

//  function checkNum() {
//     var input = document.getElementById("inputfield");
//     return Math.cos;
//  }

//  function checkNum() {
//     var input = document.getElementById("inputfield");
//     return Math.sin;
//  }

//  function checkNum() {
//     var input = document.getElementById("inputfield");
//     return Math.tan;
//  }
// function

function ln(){
    if(x <= 0) return "Eror: Negative Negative";
    return Math.log(x);
}

function checkNum(){
    return Math.sin();
}