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
	const instructions = d.split('');
	const fieldPattern = ['r', 'v', 'b', 'g', 'y', 'o'];
	let currentPos = 0;
	const occur = new Map<string, number>();
	let distanceTraveled = 0;

	instructions.forEach(instruction => {
		occur.set(instruction, occur.getOrInsert(instruction, 0) + 1);
	});
	fieldPattern.forEach((field, pos) => {
		const count = occur.get(field);
		if (count) {
			if (currentPos != pos) {
				// moving to a new position
				distanceTraveled += (6 - (pos - currentPos));
				distanceTraveled += (count - 1) * 6;
				currentPos = pos;
			} else {
				// Red starting location
				distanceTraveled += count * 6;
			}
		}
	});
	return distanceTraveled;
};
