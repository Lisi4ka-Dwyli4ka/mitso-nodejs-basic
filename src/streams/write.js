import fs from 'fs'

const write = async () => {
	const writeStream = fs.createWriteStream('./files/fileToWrite.txt')

	process.stdin.pipe(writeStream)

	process.stdin.on('end', () => {
		console.log('Запись завершена')
	})

	writeStream.on('error', (error) => {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	})

	console.log('Введите текст (Ctrl+C для завершения):')
};

await write()
