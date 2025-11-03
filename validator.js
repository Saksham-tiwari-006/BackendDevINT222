import validator from "validator"
import chalk from "chalk"

const res=validator.isEmail("abc@gmail.com");
console.log(res)

console.log(res? chalk.green.inverse(res):chalk.red.inverse(res))

//print Error in bright red and succes message in green wwith different style 
//Display "warning default Error red bold ,rest white ----nested style"
//
console.log(chalk.red.bold(' Error: Something went wrong!'));
console.log(chalk.greenBright.italic(' Success: Operation completed!'));
console.log(
  chalk.bgWhite.black(
    ' Warning: ' + chalk.red.bold('Default Error') + ' red bold, rest white'
  )
);
//Display default Error low disk space with yellow background and black text.
const RESET = "\x1b[0m";
const BLACK = "\x1b[30m";
const BG_YELLOW = "\x1b[43m";
console.log(`${BG_YELLOW}${BLACK}Error: Low disk space${RESET}`);
