const displayScreen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

buttons.forEach((button) =>
	button.addEventListener('click', (event) => {
		// is number?
		if (event.target.classList.contains('number')) {
			console.log(event.target.textContent);
		}

		// is dot?
		if (event.target.classList.contains('dot')) {
			console.log(event.target.textContent);
		}

		// is operator?
		if (event.target.classList.contains('operator')) {
			console.log(event.target.textContent);
		}

		// is delete button?
		if (event.target.classList.contains('delete')) {
			console.log(event.target.textContent);
		}

		// is clear button?
		if (event.target.classList.contains('clear')) {
			console.log(event.target.textContent);
		}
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
