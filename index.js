const fs = require('fs');
const path = require('path');
let command = process.argv[2];
let args = process.argv.slice(3)
let availableCommands = ['add', 'list'];
// console.log("command:", command);
// console.log("args:", args);
let printHelp = () => {
  return `Help: \n add: Add a note`;
}
if (!command) {
  console.log(printHelp());
  process.exit(0)

}
if (!availableCommands.includes(command)) {
  console.error(`Unknown command: ${command} isn't a supported command \n ${printHelp()}`)
  process.exit(1)
}

const loadNotes = () => {
  return fs.readFileSync(path.join(__dirname, '/notes.json'), 'utf8');
}
try {
  console.log("Notes array:", JSON.parse(loadNotes()));
}catch (e) {
  console.error("invalid json file");
  process.exit(1);
}

