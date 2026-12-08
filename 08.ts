export const part1 = async (d: string) => {
	const data = d.split('\n').map(e => e.split(': ')[1]);
	let seed = data[0];
	const passwordStartPos = +data[1];
	const passwordLength = +data[2];
	const passwordEndPos = passwordStartPos + passwordLength;
	let i = 1;
	while (seed.length < passwordEndPos) {
		const chunk = seed.substring(i - 1, i - 1 + i);
		seed += chunk.split('').reverse().join('');
		i++;
	}
	return seed.substring(passwordStartPos - 1, passwordEndPos - 1);
};

export const part2 = async (d: string) => {
	const data = d.split('\n');
	data.splice(0, data.length);
	return data;
};
