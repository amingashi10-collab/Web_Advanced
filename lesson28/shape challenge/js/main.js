
var button1 = document.getElementById('btn1');
var button2 = document.getElementById('btn2');
var button3 = document.getElementById('btn3');


var triangle = document.getElementById('triangle');
var square = document.getElementById('square');
var circle = document.getElementById('circle');

button1.addEventListener('click', function() {
    triangle.classList.remove('hidden');
});

button2.addEventListener('click', function() {
    square.classList.remove('hidden');
});

button3.addEventListener('click', function() {
    circle.classList.remove('hidden');
});
