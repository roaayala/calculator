const displayScreen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

displayScreen.textContent = '0';
let displayScreenTextContent = '';
let firstNumber;
let secondNumber;
let operator;

buttons.forEach((button) => {
	button.addEventListener('click', (event) => {
		const key = event.target.textContent;
		displayScreenTextContent += key;
		displayScreen.textContent = displayScreenTextContent;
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
