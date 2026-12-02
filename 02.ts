export const part1 = async (d: string) => {
	const instructions = d.split('');
	const fieldPattern = ['r', 'o', 'y', 'g', 'b', 'v'];
	let currentPosition = 0;
	let distanceTraveled = 0;
	instructions.forEach(instruction => {
		do {
			currentPosition = (currentPosition + 1) % 6;
			distanceTraveled++;
		} while (instruction != fieldPattern[currentPosition]);
	});
	return distanceTraveled;
};

export const part2 = async (d: string) => {
	const data = d.split('\n');
	data.splice(0, data.length);
	return data;
};
