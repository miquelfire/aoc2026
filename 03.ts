export const part1 = async (d: string) => {
	const trees = new Set<string>();
	const data = d.split('\n').map(e => e.split(''));
	let squares = 0;
	data.forEach((row, y) => {
		row.forEach((tile, x) => {
			const pos = [y, x].join('x');
			if (tile == '#') {
				trees.add(pos);
			}
		});
	});
	for (let y = 0; y < data.length - 1; y++) {
		for (let x = 0; x < data[y].length - 1; x++) {
			const maxWidth = Math.min(data.length - y - 1, data[y].length - x - 1);
			for (let w = 0; w < maxWidth; w++) {
				const corners = [[y, x].join('x')];
				corners.push([y, x + w + 1].join('x'));
				corners.push([y + w + 1, x].join('x'));
				corners.push([y + w + 1, x + w + 1].join('x'));
				if (trees.has(corners[0]) && trees.has(corners[1]) && trees.has(corners[2]) && trees.has(corners[3])) {
					squares++;
				}
			}
		}
	}
	return squares;
};

export const part2 = async (d: string) => {
	const trees = new Set<string>();
	const data = d.split('\n').map(e => e.split(''));
	let squares = 0;
	data.forEach((row, y) => {
		row.forEach((tile, x) => {
			const pos = [y, x].join('x');
			if (tile == '#') {
				trees.add(pos);
			}
		});
	});
	const maxWidth = data.length;
	for (let y = 0; y < data.length - 1; y++) {
		for (let x = 0; x < data[y].length - 1; x++) {
			for (let w = 1; w < maxWidth; w++) {
				for (let rot = 0; rot < w; rot++) {
					const corners = [[y, x].join('x')];
					// TODO: Find other three corners using w and rot
					corners.push([y + rot, x + w - rot].join('x'));
					corners.push([y + w - rot, x - rot].join('x'));
					corners.push([y + w, x + w - rot - rot].join('x'));
					if (trees.has(corners[0]) && trees.has(corners[1]) && trees.has(corners[2]) && trees.has(corners[3])) {
						squares++;
					}
				}
			}
		}
	}
	return squares;
};
