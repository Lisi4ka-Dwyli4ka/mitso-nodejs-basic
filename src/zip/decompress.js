import fs from 'fs'
import zlib from 'zlib'
import { pipeline } from 'stream/promises'

const decompress = async () => {
	try {

		const readStream = fs.createReadStream('./files/archive.gz')
		const writeStream = fs.createWriteStream('./files/fileToCompress.txt')
		const gunzip = zlib.createGunzip() 

		await pipeline(readStream, gunzip, writeStream)

		console.log('Файл успешно распакован из archive.gz')
	} catch (error) {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	}
};

await decompress()
