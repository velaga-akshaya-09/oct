function convertNumber(){
    const num=parseInt(document.getElementById("input1").value);
    const format=document.getElementById("sel").value;
    const resultNum=document.getElementById("result");
    if(isNaN(num)){
        resultNum.innerText="please enter a valid number";
        resultNum.style.color="white";
        return;
    }
    let result="";
    if(format==="octal"){
        result=num.toString(8);
    }
    else if(format==="hexa"){
        result=num.toString(16).toUpperCase();
    }
    resultNum.style.color="white";
    resultNum.innerText=`converted value:${result}`;
   }