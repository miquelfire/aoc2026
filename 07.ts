export const part1 = async (d: string) => {
	const processQueue = [];
	const atRegEx = /([A-Z]+) is at (\d+),(\d+)/;
	const fromRegEx = /([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)/;
	const betweenRegEx = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;
	const processed = new Map<string, number[]>();
	const unprocessed = new Map<string, string[]>();
	const instructions = d.split('\n');
	// Just find the shovel bit
	for (const instruction of instructions) {
		const atMatch = atRegEx.exec(instruction);
		if (atMatch != null) {
			processed.set(atMatch[1], [+atMatch[2], +atMatch[3]]);
		}

		const fromMatch = fromRegEx.exec(instruction);
		if (fromMatch != null) {
			unprocessed.set(fromMatch[1], [fromMatch[1], 'from', fromMatch[2], fromMatch[3], fromMatch[4]]);
		}

		const betweenMatch = betweenRegEx.exec(instruction);
		if (betweenMatch != null) {
			unprocessed.set(betweenMatch[1], [betweenMatch[1], 'between', betweenMatch[2], betweenMatch[3]]);
		}
	}

	processQueue.push(unprocessed.get('SHOVEL'));
	while (processQueue.length > 0) {
		const current = processQueue[processQueue.length - 1] as string[];
		switch (current[1]) {
			case 'between': {
				const pointA = processed.get(current[2]);
				const pointB = processed.get(current[3]);
				if (!pointA) {
					processQueue.push(unprocessed.get(current[2]));
				}
				if (!pointB) {
					processQueue.push(unprocessed.get(current[3]));
				}
				if (!pointA || !pointB) {
					break;
				}
				const thisPoint = [];
				thisPoint.push(pointA[0] - ((pointA[0] - pointB[0])/2));
				thisPoint.push(pointA[1] - ((pointA[1] - pointB[1])/2));
				processed.set(current[0], thisPoint);
				processQueue.pop();
				break;
			}
			case 'from': {
				const otherPoint = processed.get(current[4]);
				if (!otherPoint) {
					processQueue.push(unprocessed.get(current[4]));
					break;
				}
				const thisPoint = [otherPoint[0] + parseInt(current[2]), otherPoint[1] + parseInt(current[3])];
				processed.set(current[0], thisPoint);
				processQueue.pop();
				break;
			}
		}
	}
	const shovel = processed.get('SHOVEL');
	if (!shovel) {
		return 'ERROR! Shovel not found!';
	}
	return shovel.join(',');
};

export const part2 = async (d: string) => {
	const processQueue = [];
	const atRegEx = /([A-Z]+) is at (\d+),(\d+)/;
	const fromRegEx = /([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)/;
	const betweenRegEx = /([A-Z]+) is between ([A-Z]+) and ([A-Z]+)/;
	const processed = new Map<string, number[]>();
	const unprocessed = new Map<string, string[]>();
	const instructions = d.split('\n');

	for (const instruction of instructions) {
		const atMatch = atRegEx.exec(instruction);
		if (atMatch != null) {
			processed.set(atMatch[1], [+atMatch[2], +atMatch[3]]);
		}

		const fromMatch = fromRegEx.exec(instruction);
		if (fromMatch != null) {
			unprocessed.set(fromMatch[1], [fromMatch[1], 'from', fromMatch[2], fromMatch[3], fromMatch[4]]);
		}

		const betweenMatch = betweenRegEx.exec(instruction);
		if (betweenMatch != null) {
			unprocessed.set(betweenMatch[1], [betweenMatch[1], 'between', betweenMatch[2], betweenMatch[3]]);
		}
	}

	processQueue.push(unprocessed.get('X'));
	while (processQueue.length > 0) {
		const current = processQueue[processQueue.length - 1] as string[];
		if (!current) debugger;
		switch (current[1]) {
			case 'between': {
				const pointA = processed.get(current[2]);
				const pointB = processed.get(current[3]);
				if (!pointA) {
					processQueue.push(unprocessed.get(current[2]));
				}
				if (!pointB) {
					processQueue.push(unprocessed.get(current[3]));
				}
				if (!pointA || !pointB) {
					break;
				}
				const thisPoint = [];
				thisPoint.push(pointA[0] - ((pointA[0] - pointB[0])/2));
				thisPoint.push(pointA[1] - ((pointA[1] - pointB[1])/2));
				processed.set(current[0], thisPoint);
				processQueue.pop();
				break;
			}
			case 'from': {
				const otherPoint = processed.get(current[4]);
				if (!otherPoint) {
					processQueue.push(unprocessed.get(current[4]));
					break;
				}
				const thisPoint = [otherPoint[0] + parseInt(current[2]), otherPoint[1] + parseInt(current[3])];
				processed.set(current[0], thisPoint);
				processQueue.pop();
				break;
			}
		}
	}
	const shovel = processed.get('SHOVEL');
	if (!shovel) {
		return 'ERROR! Shovel not found!';
	}
	return shovel.join(',');
};
