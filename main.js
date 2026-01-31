const displayScreen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

buttons.forEach((button) =>
	button.addEventListener('click', (event) => {
		// is number?
		if (event.target.classList.contains('number')) {
			console.log(event.target.textContent);
		}

		// is dot?

		// is operator?

		// is delete button?

		// is clear button?
	}),
);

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
