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
			updateUI();
		}

		// is dot?
		if (event.target.classList.contains('dot')) {
			const dot = event.target.textContent;
			calculator.current += dot;
			updateUI();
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
			if (calculator.prev) {
				calculator.current = `${operate(
					calculator.prev,
					calculator.current,
					calculator.operator,
				)}`;
				calculator.prev = '';
				calculator.operator = null;
				updateUI();
			}
		}

		// is delete button?
		if (event.target.classList.contains('delete')) {
			if (calculator.current.length > 0) {
				calculator.current = calculator.current.slice(0, -1);
				updateUI();
			}

			if (calculator.current.length === 0) {
				calculator.current = '0';
				updateUI();
			}
		}

		// is clear button?
		if (event.target.classList.contains('clear')) {
			reset();
		}
	}),
);

function updateUI() {
	calculator.displayScreenValue = calculator.current;
	displayScreen.textContent = calculator.displayScreenValue;
}

function debug() {
	console.log(`displayScreen is ${calculator.displayScreenValue}`);
	console.log(`prev is ${calculator.prev}`);
	console.log(`current is ${calculator.current}`);
	console.log(`operator is ${calculator.operator}`);
}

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
