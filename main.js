// Javascript Conditionals
function odd_even() {
    num1 = document.getElementById('input1').value;

    if (num1 % 2) {
        document.getElementById('output').innerHTML = 'It is even';
    }
    else {
        document.getElementById('output').innerHTML = 'It is odd';
    }
        
    if (num1 == 0) {
        document.getElementById('output').innerHTML = 'It is zero';
    }
}