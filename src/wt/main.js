import { Worker } from 'worker_threads'
import os from 'os'

const performCalculations = async () => {
	const cores = os.cpus().length
	const results = []
	const workers = []

	for (let i = 0; i < cores; i++) {
		workers.push(new Worker('./worker.js'))
	}

	const promises = workers.map((worker, index) => {
		return new Promise((resolve) => {
			const number = 10 + index

			worker.postMessage(number)

			worker.on('message', (data) => {
				results[index] = {
					status: 'resolved',
					data: data,
				}
				resolve()
			})

			worker.on('error', () => {
				results[index] = {
					status: 'error',
					data: null,
				}
				resolve()
			})
		})
	})

	await Promise.all(promises)
	console.log(results)
};

await performCalculations()
