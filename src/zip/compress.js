import fs from 'fs'
import zlib from 'zlib'
import { pipeline } from 'stream/promises'

const compress = async () => {
	try {
		const readStream = fs.createReadStream('./files/fileToCompress.txt')
		const writeStream = fs.createWriteStream('./files/archive.gz')
		const gzip = zlib.createGzip() 

		await pipeline(readStream, gzip, writeStream)

		console.log('Файл успешно сжат в archive.gz')
	} catch (error) {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	}
};

await compress()
