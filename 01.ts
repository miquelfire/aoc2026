export const part1 = async (d: string) => {
	const data = d.split('\n');
	const dataCounts = new Map<string, number>();
	data.forEach(id => {
		dataCounts.set(id, dataCounts.getOrInsert(id, 0) + 1);
	});
	const counts = [...dataCounts.entries()];
	counts.sort((a, b) => b[1] - a[1]);
	return +counts[0][0] * +counts[1][0] * +counts[2][0];
};

export const part2 = async (d: string) => {
	const data = d.split('\n');
	const dataCounts = new Map<string, number>();
	data.forEach(id => {
		dataCounts.set(id, dataCounts.getOrInsert(id, 0) + 1);
	});
	const counts = [...dataCounts.entries()];
	counts.sort((a, b) => a[1] - b[1]);
	return +counts[0][0] * +counts[1][0] * +counts[2][0];
};
