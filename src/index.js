require('dotenv').config();
const axios = require('axios');
const { Client, GatewayIntentBits, verifyString } = require("discord.js");

const client = new Client({
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent,
		GatewayIntentBits.GuildMembers,
	],
});

// defining constants
const prefix ='$$';
const url = 'https://api.coingecko.com/api/v3/coins/brick';
const currencies = new Array('ars', 'aud', 'bch', 'bdt', 'bhd', 'bmd', 'bnb', 'brl', 'btc', 'cad', 'chf', 'clp', 'cny', 'czk', 'dkk', 'dot', 'eos', 'eth', 'eur', 'gbp',
							'hkd', 'huf', 'idr', 'ils', 'inr', 'jpy', 'krw', 'kwd', 'lkr', 'ltc', 'mmk', 'mxn', 'myr', 'ngn', 'nok', 'nzd', 'php', 'pkr', 'pln', 'rub',
							'sar', 'sek', 'sgd', 'thb', 'try', 'twd', 'uah', 'usd', 'vef', 'vnd', 'xag', 'xau', 'xdr', 'xlm', 'xrp', 'yfi', 'zar', 'bits', 'link', 'sats');

// utility function: returns true only if the last message author has got the "required_rank" rank.
function verify_user(message, required_rank){
	const member = message.guild.members.cache.get(message.author.id);
	const allowedRole = message.guild.roles.cache.find(role => role.name === required_rank);
	if(!(allowedRole && member.roles.cache.has(allowedRole.id))) {
		message.channel.send("You need the \'Mod\' role to use this command.");
		return false;
	}
	return true;
}

// utility function: checks if a currency in valid
function verify_currency(message, currency){
	if (currencies.includes(currency)) return true;
	message.channel.send("The inserted currency is invalid or not existant. Check all the supported currencies with the '$$currency' command.");
	return false;
}

// help message with command explaination
function help(message){
	message.channel.send('ALL COMMANDS HAVE TO RESPECT THIS FORMAT: $$command_name arg1 arg2 arg3 ...\n\n' + 
	'-brickinfo(): responds with the current brick price. Supports different currencies (eur, usd or others) but \'usd\' is default.\n' + 
	'-howmuch( currency, bricks, money ): given a currency and one between a certain amount of bricks or money, it outputs how much that quantity is worth. the value to find has to be passed as \'?\'. ' +
	'-auto( time, currency ): automatically calls "brickinfo" if you specicy and amounth of hours. To shut it down follow it with \'0\' or leave blank. Like brickinfo, it accepts a currency.\n' +
	'-currency(): print a list of all supported currencies\n' +
	'-botinfo(): shows infos regarding this bot.\n' +
	'-help(): you already used it to generate this message.\n');
}

// info about the bot
function botinfo(message){
	message.channel.send('-CGkBot for BrickStonks\n -version: 1.0\n\n -This bot was made for the BrickStonks server\n -Consider supporting the author if you found it useful\n');
}

// prints a list of all supported currencies
function currency(message){
	message.channel.send('This is an alphabetical list of all the supported currencies:\n' +
	'ars, aud, bch, bdt, bhd, bmd, bnb, brl, btc, cad, chf, clp, cny, czk, dkk, dot, eos, eth, eur, gbp, hkd, huf, idr, ils, inr, jpy, krw, kwd, lkr, ltc, mmk, mxn, myr, ngn, nok, nzd, php, pkr, pln, rub, sar, sek, sgd, thb, try, twd, uah, usd, vef, vnd, xag, xau, xdr, xlm, xrp, yfi, zar, bits, link, sats');
}

// gathers info regarding brick prices
async function brickinfo(message, currency = 'usd'){
	// validaying inputs
	if(!verify_currency(message, currency)) return;
	const response = await axios.get(url);
	const value = response.data.market_data.current_price[currency]; 
	message.channel.send('-------------------------------\n' +
	' Currently, 1 brick is equal to ' + value + ' ' + currency + '.\n' +
	'-------------------------------\n');
}

// automatic bricks<==>money calculator
async function howmuch(message, currency, bricks, money){
	if(!verify_currency(message, currency)) return;
	if(!(bricks == '?' || money == '?') || (bricks == '?' && money == '?')){
		message.channel.send("One of the two has to be unknown.");
		return;
	}
	
	const response = await axios.get(url);
	const value = response.data.market_data.current_price[currency]; 

	if(bricks =='?'){
		message.channel.send('-------------------------------\n' +
			money + ' ' + currency + 'are worth ' + money/value + ' brick(s) right now.' +
			'\n-------------------------------\n');
		return;
	}
	if(money =='?'){
		message.channel.send('-------------------------------\n' + 
		bricks + ' bricks are worth ' + bricks*value + ' '+ currency + ' right now.\n' + 
		'If you consider the 10% cut you would be left with ' + bricks*value*9/10 + ' ' + currency + '.\n' +
		'-------------------------------\n');
		return;
	}
}

// automatically calls brickinfo every "time" hours
var auto_id = undefined;
function auto(message, time = 0, currency = 'usd'){
	// checking if the user has the required role to do so
	if(!verify_user(message, 'Mod')) return;
	// se auto_id è undefined allora la ripetizione è disabilitata e va attivata
	if(time && auto_id == undefined) auto_id = setInterval(brickinfo, 1000*3600*time, message, currency);
	// altrimenti va termianta
	else{
		clearInterval(auto_id);
		auto_id = undefined;
	}
}

// boot message
client.on("ready", () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

// message reader
client.on("messageCreate", (message) => {
	if(!message.content.startsWith(prefix) || message.author.bot ) return;
	// command decomposition
	const args = message.content.slice(prefix.length).trim().split(/ +/);
    const command = args.shift().toLowerCase();
try {
	// command list
	switch (command){
		case 'brickinfo':
			brickinfo(message, args[0]);
			break;
		case 'auto':
			auto(message, args[0], args[1]);
			break;
		case 'help':
			help(message);
			break;
		case 'botinfo':
			botinfo(message);
			break;
		case 'currency':
			currency(message);
			break
			case 'howmuch':
			howmuch(message, args[0], args[1], args[2]);
			break
		default : message.channel.send('Invalid command. If you need some help with commands type \'$$help\' !');
	}
}
// error handling
catch (error) {
	console.error('Error fetching data:', error);
	message.channel.send('An error occurred while fetching data.');
  }
});

// login
client.login(process.env.TOKEN);