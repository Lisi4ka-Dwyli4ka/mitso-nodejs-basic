import crypto from 'crypto'
import fs from 'fs/promises'

const calculateHash = async () => {
	try {
		const fileBuffer = await fs.readFile('./files/fileToCalculateHashFor.txt')

		const hashSum = crypto.createHash('sha256').update(fileBuffer).digest('hex')

		console.log(hashSum)
	} catch (error) {
		if (error.code === 'ENOENT') {
			throw new Error('FS operation failed')
		}
		throw error
	}
};

await calculateHash()
