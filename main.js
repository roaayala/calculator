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
			calculator.displayScreenValue = calculator.current;
			displayScreen.textContent = calculator.displayScreenValue;
		}

		// is dot?
		if (event.target.classList.contains('dot')) {
			const dot = event.target.textContent;
			calculator.current += dot;
			calculator.displayScreenValue = calculator.current;
			displayScreen.textContent = calculator.displayScreenValue;
		}

		// is operator?
		if (event.target.classList.contains('operator')) {
			const operator = event.target.textContent;

			if (calculator.operator === null) {
				calculator.prev = calculator.current;
				calculator.current = '';
				calculator.operator = operator;
			}

			if (operator && calculator.current) {
				calculator.current = `${operate(
					calculator.prev,
					calculator.current,
					calculator.operator,
				)}`;
				calculator.prev = calculator.current;
				calculator.current = '';
				calculator.operator = null;
			}

			if (operator) {
				calculator.operator = operator;
			}
		}

		// is calculate button?
		if (event.target.classList.contains('calculate')) {
			calculator.current = `${operate(
				calculator.prev,
				calculator.current,
				calculator.operator,
			)}`;
			calculator.prev = '';
			calculator.operator = null;
			calculator.displayScreenValue = calculator.current;
			displayScreen.textContent = calculator.displayScreenValue;
		}

		// is delete button?
		if (event.target.classList.contains('delete')) {
			console.log(event.target.textContent);
		}

		// is clear button?
		if (event.target.classList.contains('clear')) {
			displayScreen.textContent = calculator.displayScreenValue;
			reset();
		}
		console.log('cal dis ' + calculator.displayScreenValue);
		console.log('cal prev ' + calculator.prev);
		console.log('cal current ' + calculator.current);
		console.log('cal operator ' + calculator.operator);
	}),
);

function updateUI() {}

function reset() {
	calculator.displayScreenValue = '0';
	calculator.prev = '';
	calculator.current = '';
	calculator.operator = null;

	displayScreen.textContent = calculator.displayScreenValue;
}

function operate(x, y, operator) {
	const numberOne = Number(x);
	const numberTwo = Number(y);

	if (operator === '+') {
		return add(numberOne, numberTwo);
	}

	if (operator === '-') {
		return subtract(numberOne, numberTwo);
	}

	if (operator === '*') {
		return multiply(numberOne, numberTwo);
	}

	if (operator === '/') {
		return divide(numberOne, numberTwo);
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
