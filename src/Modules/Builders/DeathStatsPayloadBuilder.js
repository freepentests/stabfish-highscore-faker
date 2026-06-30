export default class DeathStatsPayloadBuilder {
	constructor() {
		// {"scores":[{"id":"fuck","name":"blmsm","score":4000000,"kills":999,"maxMultiKills":0,"life":995224,"date":"29-6-2026","time":1782766079959,"bodyType":0,"spearType":0,"faceType":0,"hatType":0,"isMaster":0,"isKrakenRun":0,"numUnlocked":0,"portal":"","skin":0}],"msgId":"nig","msgTime":1782766079959}

		// "score," "kills," "name," and possibly "date" are the only keys that really matter
		this.scores = [{
			id: '', // this can be found in the 'myInfo' key in the localstorage of the browser, or it can just be randomly generated
			name: '',
			score: 0,
			kills: 0,
			maxMultiKills: 0,
			life: 0,
			date: '29-6-2026',
			time: 0,
			bodyType: 0,
			spearType: 0,
			faceType: 0,
			hatType: 0,
			isMaster: 0,
			isKrakenRun: 0,
			numUnlocked: 0,
			portal: '',
			skin: 0
		}];

		this.msgId; // randomly generated
		this.msgTime; // Date.now()
	}

	setMsgId(value) {
		this.msgId = value;
		return this;
	}

	setMsgTime(value) {
		this.msgTime = value;
		return this;
	}

	setScoreId(value) {
		this.scores[0].id = value;
		return this;
	}

	setScoreName(value) {
		this.scores[0].name = value;
		return this;
	}

	setScoreScore(value) {
		this.scores[0].score = value;
		return this;
	}

	setScoreKills(value) {
		this.scores[0].kills = value;
		return this;
	}

	setScoreMaxMultiKills(value) {
		this.scores[0].maxMultiKills = value;
		return this;
	}

	setScoreLife(value) {
		this.scores[0].life = value;
		return this;
	}

	setScoreDate(value) {
		this.scores[0].date = value;
		return this;
	}

	setScoreTime(value) {
		this.scores[0].time = value;
		return this;
	}

	setScoreBodyType(value) {
		this.scores[0].bodyType = value;
		return this;
	}

	setScoreSpearType(value) {
		this.scores[0].spearType = value;
		return this;
	}

	setScoreFaceType(value) {
		this.scores[0].faceType = value;
		return this;
	}

	setScoreHatType(value) {
		this.scores[0].hatType = value;
		return this;
	}

	setScoreIsMaster(value) {
		this.scores[0].isMaster = value;
		return this;
	}

	setScoreIsKrakenRun(value) {
		this.scores[0].isKrakenRun = value;
		return this;
	}

	setScoreNumUnlocked(value) {
		this.scores[0].numUnlocked = value;
		return this;
	}

	setScorePortal(value) {
		this.scores[0].portal = value;
		return this;
	}

	setScoreSkin(value) {
		this.scores[0].skin = value;
		return this;
	}

	serialize() {
		return JSON.stringify({
			scores: this.scores,
			msgId: this.msgId,
			msgTime: this.msgTime,
		});
	}
}

