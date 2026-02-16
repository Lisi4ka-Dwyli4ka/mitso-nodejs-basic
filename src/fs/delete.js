import fs from 'fs/promises'
const remove = async () => {
	try {
		await fs.access('./files/fileToRemove.txt')
		await fs.unlink('./files/fileToRemove.txt')
	} catch (error) {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	}
	// Write your code here
}

await remove()
