import fs from 'fs/promises'
const copy = async () => {
	try {
		await fs.access('./files')
		try {
			await fs.access('./files_copy')
			throw new Error('FS operation failed')
		} catch (error) {
			if (error.code === 'ENOENT') {
				await fs.mkdir('./files_copy')

				const files = await fs.readdir('./files')

				for (const file of files) {
					await fs.copyFile(`./files/${file}`, `./files_copy/${file}`)
				}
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

await copy()
