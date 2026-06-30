import Cheat from './Modules/Cheat.js';
import Helpers from './Modules/Helpers.js';

(async () => {
	const highestScore = await Helpers.getHighestScoreForToday();
	console.log(`The highest record for today has a score of ${highestScore.score}, and it is owned by ${highestScore.name}.`);
	console.log('\n------------\n');
	console.log('Stabfish.io high score forger.\n');
	console.log('CAUTION: Do not give yourself too much score, as it could be detected by the anti-cheat system. Just give yourself a score very slightly higher than the current first place on the leaderboard.');
	console.log('\n------------\n');

	const name = await Helpers.prompt('What username do you desire to use for the forged high score? >> ');
	const kills = Number(await Helpers.prompt('How many kills do you desire to obtain? >> '));
	const score = Number(await Helpers.prompt('How much score do you desire to obtain? >> '));
	const times = Number(await Helpers.prompt('How many places on the leaderboard do you desire to give yourself? >> '));

	for (let i = 0; i < times; i++) {
		new Cheat().createFakeScore({
			name,
			kills,
			score
		})
			.then((response) => console.log(response))
			.catch((error) => console.log(error));
	}
})();

