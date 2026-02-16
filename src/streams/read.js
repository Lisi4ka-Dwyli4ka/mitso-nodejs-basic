import fs from 'fs'

const read = async () => {
	const readStream = fs.createReadStream('./files/fileToRead.txt')

	readStream.pipe(process.stdout)

	readStream.on('error', (error) => {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	})
};

await read()
