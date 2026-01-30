const displayScreen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

displayScreen.textContent = '0';
let displayScreenTextContent = '';
let numbers = ['', ''];
let operators = ['+', '-', '*', '='];

buttons.forEach((button) => {
	button.addEventListener('click', (event) => {
		const key = event.target.textContent;
		const operator = operators.find((operator) => operator === key);
		console.log(operator);
	});
});

function updateScreen() {}

function operate(x, y, operator) {
	if (operator === '+') {
		add(x, y);
	}

	if (operator === '-') {
		subtract(x, y);
	}

	if (operator === '*') {
		multiply(x, y);
	}

	if (operator === '/') {
		divide(x, y);
	}
}

function add(x, y) {
	return x + y;
}

function subtract(x, y) {
	return x - y;
}

function multiply(x, y) {
	return x * y;
}

function divide(x, y) {
	return x / y;
}
