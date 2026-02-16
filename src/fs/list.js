import fs from 'fs/promises'
const list = async () => {
	try {
		await fs.access('./files')
		const files = await fs.readdir('./files')
		console.log(files)
	} catch (error) {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	}
	// Write your code here
};

await list()
