import fs from 'fs/promises'
const rename = async () => {
	try {
		await fs.access('./files/wrongFilename.txt')

		try {
			await fs.access('./files/properFilename.md')
			throw new Error('FS operation failed')
		} catch (error) {
			if (error.code === 'ENOENT') {
				await fs.rename(
					'./files/wrongFilename.txt',
					'./files/properFilename.md'
				)
			} else {
				throw error
			}
		}
	} catch (error) {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	}
	// Write your code here
}

await rename()
