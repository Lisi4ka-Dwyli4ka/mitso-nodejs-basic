import fs from 'fs/promises'
const read = async () => {
	try {
		await fs.access('./files/fileToRead.txt')
		const data = await fs.readFile('./files/fileToRead.txt', 'utf8')
		console.log(data)
	} catch (error) {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	}
	// Write your code here
};

await read()
