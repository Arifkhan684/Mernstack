const { Telegraf } = require("telegraf");
require("dotenv").config();


let binarysearch = `
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // target found, return index
    } else if (arr[mid] < target) {
      left = mid + 1; // search in right half
    } else {
      right = mid - 1; // search in left half
    }
  }

  return -1; // target not found
}

// Example usage:
const numbers = [1, 3, 5, 7, 9, 11, 13];
console.log(binarySearch(numbers, 7));  // Output: 3
console.log(binarySearch(numbers, 2));  // Output: -1

`


const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => ctx.reply('Welcome To the new Coding bot '));
bot.command('whomadethis', (ctx) => ctx.reply('Arifkhan'))
bot.command('Bye', (ctx) => ctx.reply('Have a great day ahead! 🌟'))
bot.command('binarysearch', (ctx) => ctx.reply(binarysearch))

bot.on('sticker', (ctx) => ctx.reply('❤️'))

bot.launch();