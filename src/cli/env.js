const parseEnv = () => {
console.log('Все переменные:')
console.log(process.env)

	const mitsoVars = []
	for (const [key, value] of Object.entries(process.env)) {
		if (key.startsWith('MITSO_')) {
			mitsoVars.push(`${key}=${value}`)
		}
	}
	console.log(mitsoVars.join('; '))
	// Write your code here
};

parseEnv();