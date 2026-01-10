function getValue(buttonValue) {
    var input = document.getElementById("inputfield");

    input.value += buttonValue;
}


function sqrt() {
    var input = document.getElementById("inputfield");
    input.value=  Math.sqrt(input.value);
}

function exp(form) {
     var input = document.getElementById("inputfield");
    input.value=  Math.exp(input.value);
}

function changeSign(input) {
   if( input.value.substring(0, 1) == "-" ) {
    input.value = input.value.substring(1, input.value.length);
   }else{
    input.value = "-" + input.value;
   }
}
function Sq(){
    var input = document.getElementById("inputfield");
    input.value = Math.pow(input.value,2);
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
  function tan() {
    var input = document.getElementById("inputfield");
    input.value=  Math.tan(input.value);
 }
function sin() {
    var input = document.getElementById("inputfield");
    input.value=  Math.sin(input.value);
 }
 function cos() {
    var input = document.getElementById("inputfield");
    input.value=  Math.cos(input.value);
 }

function ln(){
    var input = document.getElementById("inputfield");
    input.value= Math.log(input.value);
}

