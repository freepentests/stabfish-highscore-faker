import readline from 'node:readline';

export default class Helpers {
	static generateRandomId(length = 20) {
		const characterChoices = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		let accumulatedCharacters = '';

		for (let i = 0; i < length; i++) {
			accumulatedCharacters += characterChoices.charAt(Math.floor(Math.random() * characterChoices.length));
		}

		return accumulatedCharacters;
	}

	static getCurrentDateString() {
		const date = new Date();

		const day = date.getDay();
		const month = date.getMonth();
		const year = date.getFullYear();

		const string = `${day}-${month}-${year}`; 

		return string;
	}

	static prompt(question) {
		return new Promise((resolve, reject) => {
			const rl = readline.createInterface({
				input: process.stdin,
				output: process.stdout
			});

			rl.question(question, (response) => {
				rl.close();
				resolve(response);
			});
		});
	}

	static async getHighestScoreForToday() {
		const resp = await fetch('https://stabfish.dragonwhites.com/highscores');
		const respJson = await resp.json();
		
		return respJson.todayHighscores[0];
	}
}

