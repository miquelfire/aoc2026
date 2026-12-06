function handleInput(input: string, button: string) {
	let output: string;
	switch (button[0]) {
		case 'o':
			output = (+input).toString(8);
			break;
		case 'b': {
			output = input.slice(0, -1);
			if (!output) {
				output = '0';
			}
			break;;
		}
		case '*':
			output = (+input * +(button.slice(1))) + '';
			break;
		case '/':
			output = Math.floor(+input / +(button.slice(1))) + '';
			break;
		default:
			if (button.indexOf('->') != -1) {
				const numbers = button.split('->');
				output = input.replaceAll(numbers[0], numbers[1]);
			} else {
				if (input == '0') {
					output = button;
					break;
				}
				output = input + '' + button;
			}
	}
	if (output.length > 4) {
		return input;
	}
	return output;
};

export const part1 = async (d: string) => {
	const inputs = d.split(' ').map(e => e.replace(/\[([^\]]+)]/g, '$1'));
	const outputs = new Set<number>([0]);

	inputs.forEach(button => {
		outputs.add(+handleInput('0', button));
	});
	const twoButtons = inputs.flatMap((v) => inputs.map(w => [v, w]));
	twoButtons.forEach(buttons => {
		outputs.add(+handleInput(handleInput('0', buttons[0]), buttons[1]));
	});

	const threeButtons = inputs.flatMap(e1 => inputs.flatMap(e2 => inputs.map(e3 => [e1, e2, e3])));
	threeButtons.forEach(buttons => {
		outputs.add(+handleInput(handleInput(handleInput('0', buttons[0]), buttons[1]), buttons[2]));
	});

	return [...outputs].reduce((p, v) => p + v, 0);
};

export const part2 = async (d: string) => {
	const buttons = d.split(' ').map(e => e.replace(/\[([^\]]+)]/g, '$1'));
	const outputs = new Set<number>([0]);
	const queue = ['0'];

	/*
	Make a list of inputs for the handleInput function
	Run through each button
		if the output of the function exists, just ignore it
		if the output doesn't exists, add o the output list and the queue
	*/

	while (queue.length > 0) {
		const input = queue.shift();
		if (!input) continue;
		buttons.forEach(button => {
			const newInput = handleInput(input, button);
			if (input != newInput) {
				if (!outputs.has(+newInput)) {
					queue.push(newInput);
					outputs.add(+newInput);
				}
			}
		});
	}

	return [...outputs].reduce((p, v) => p + v, 0);
};
