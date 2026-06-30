import DeathStatsPayloadBuilder from './Builders/DeathStatsPayloadBuilder.js';
import Encrypter from './PayloadEncrypter/Encrypter.js';
import Helpers from './Helpers.js';

export default class Cheat {
	#SOCKETIO_URL = 'wss://stabfish.dragonwhites.com/socket.io/?EIO=3&transport=websocket';

	#generateForgedScorePayload(object, name, kills, score) {
		if (arguments.length === 1 && object) {
			name = object.name;
			kills = object.kills;
			score = object.score;
		} else if (arguments.length === 3) {
			name = arguments[0];
			kills = arguments[1];
			score = arguments[2];
		} else {
			throw new Error('No object passed or non-exiguous number of arguments passed.');
		};

		const builder = new DeathStatsPayloadBuilder();
		const scoreTime = Date.now();

		const payloadData = builder
			.setScoreId(Helpers.generateRandomId())
			.setScoreName(name)
			.setScoreKills(kills)
			.setScoreScore(score)
			.setScoreDate(Helpers.getCurrentDateString())
			.setScoreTime(scoreTime)
			.setScoreLife(10_000)
			.setMsgTime(scoreTime)
			.setMsgId(Helpers.generateRandomId())
			.serialize();

		const encryptedPayload = new Encrypter().encrypt(payloadData);

		return encryptedPayload;
	}

	#sendScore(encryptedPayload) {
		// For some reason, stabfish.io uses socket.io to send the highscores instead of just using an HTTP request, which is more inefficient

		return new Promise((resolve, reject) => {
			// You're probably asking, "why is this person setting up raw WebSockets instead of using the socket.io library?," and the answer is that libraries are skidding. The definition of skidding is "incorporating other people's code into your project and passing it off as yours," which is ALSO THE EXACT DEFINITION of libraries. That's why I refuse to use libraries now. I only ever use other people's libraries if I've re-implemented my own version of them from scratch first, which, in this case, I havent. 

			const ws = new WebSocket(this.#SOCKETIO_URL);

			ws.onopen = () => {
				const payload = {
					encrypted: [encryptedPayload]
				};

				ws.send(`42["u", ${JSON.stringify(payload)}]`);
			};
	
			ws.onmessage = (e) => {
				if (e.data.startsWith('42["d",')) {
					ws.close();
					resolve('Successfully created high score.');
				}
			};

			// if we don't receive any response from the server within 10 seconds, then close the socket
			setTimeout(() => {
				ws.close();
				reject('Failed to create high score.');
			}, 10_000);
		});
	}

	async createFakeScore(...args) { // create fake high score
		const encryptedPayload = this.#generateForgedScorePayload(...args);
		const result = await this.#sendScore(encryptedPayload);

		return result;
	}
}

