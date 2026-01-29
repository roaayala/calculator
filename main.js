const displayScreen = document.querySelector('.screen');
const buttons = document.querySelectorAll('.btn');

buttons.forEach((button) => {
	button.addEventListener(
		'click',
		(event) => (displayScreen.textContent = event.target.textContent),
	);
});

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
