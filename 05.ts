const handleInput = (input: string, button: string) => {
	switch (button[0]) {
		case 'o':
			return (+input).toString(8);
		case 'b': {
			const output = input.slice(0, -1);
			if (!output) {
				return '0';
			}
			return output;
		}
		case '*':
			return (+input * +(button.slice(1))) + '';
		case '/':
			return Math.floor(+input / +(button.slice(1))) + '';
		default:
			if (button.indexOf('->') != -1) {
				const numbers = button.split('->');
				return input.replaceAll(numbers[0], numbers[1]);
			} else {
				if (input == '0') {
					return button;
				}
				return input + '' + button;
			}
	}
};

export const part1 = async (d: string) => {
	const inputs = d.split(' ').map(e => e.replace(/\[([^\]]+)]/g, '$1'));
	const outputs = new Set<number>([0]);

	inputs.forEach(button => {
		outputs.add(+handleInput('0', button));
	});
	const twoButtons = inputs.flatMap((v) => inputs.map(w => [v , w]));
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
	const data = d.split('\n');
	data.splice(0, data.length);
	return data;
};
