const displayScreen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

const calculator = {
	displayScreenValue: '',
	leftSide: 0,
	rightSide: 0,
	operator: null,
	isRightSide: false,
};

buttons.forEach((button) =>
	button.addEventListener('click', (event) => {
		// is number?
		if (event.target.classList.contains('number')) {
			const number = event.target.textContent;
			if (!calculator.operator) {
				calculator.displayScreenValue += number;
				calculator.leftSide = Number(String(number));
				console.log(calculator.displayScreenValue);
				console.log(leftSide);
			}
		}

		// is dot?
		if (event.target.classList.contains('dot')) {
			console.log(event.target.textContent);
		}

		// is operator?
		if (event.target.classList.contains('operator')) {
			const operator = event.target.textContent;
			calculator.operator = operator;

			// calculator.displayScreenValue += operator;
			// console.log(calculator.displayScreenValue);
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
