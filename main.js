const displayScreen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

const calculator = {
	displayScreenValue: '',
	prev: '',
	current: '',
	operator: null,
};

buttons.forEach((button) =>
	button.addEventListener('click', (event) => {
		// is number?
		if (event.target.classList.contains('number')) {
			const number = event.target.textContent;
			calculator.current += number;
		}

		// is dot?
		if (event.target.classList.contains('dot')) {
			console.log(event.target.textContent);
		}

		// is operator?
		if (event.target.classList.contains('operator')) {
			const operator = event.target.textContent;
			if (event.target.classList.contains('operator') === '=') {
			}

			if (calculator.operator === null) {
				calculator.prev = calculator.current;
				calculator.current = '';
				calculator.operator = operator;
			} else {
				calculator.operator = operator;
			}
		}

		// is delete button?
		if (event.target.classList.contains('delete')) {
			console.log(event.target.textContent);
		}

		// is clear button?
		if (event.target.classList.contains('clear')) {
			console.log(event.target.textContent);
		}
		console.log('cal dis ' + calculator.displayScreenValue);
		console.log('cal prev ' + calculator.prev);
		console.log('cal current ' + calculator.current);
		console.log('cal operator ' + calculator.operator);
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
