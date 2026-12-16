var x = 5;

if (x > 2) {
    console.log("x value is greater than 2")
}
else{
    console.log("x value is less than two")
}


var input = document.getElementById("input_id")

var input = document.getElementById("input_id");
var button = document.getElementById("button_id");
var text = document.getElementById("txt_id");

var input1 = document.querySelector("#input_id");
var input2 = document.querySelector("#input2_id");
var btn2 = document.querySelector("#btn2_id");
var ans = document.querySelector("#answer");

btn2.addEventListener("click", function(){
    ans.innerHTML = parseInt(inout1.value) + parseInt(inout2.value);
})

button.onclick = function()
{
    if(input.value > 10)
    {
        text.innerHTML = "Input value is greater than 10";
    }
    else if(input.value < 10)
    {
        text.innerHTML ="Input value is less than 10"
    }
    else
    {
        text.innerHTML = "Input value is equal to 10"
    }
}