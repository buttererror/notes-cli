const fs = require('fs');
const path = require('path');
let argCommand = process.argv[2];
let args = process.argv.slice(3)
let availableCommands = [
  {
    value: 'add',
    description: "Add a new note"
  }, {
    value: 'list',
    description: "List all notes"
  }
];
// console.log("command:", argCommand);
// console.log("args:", args);
let printHelp = () => {
  let helpTxt = availableCommands.reduce((acc, currentValue) => {
    return acc + ` \n ${currentValue.value}: ${currentValue.description}`;
  }, '');
  return `node index.js <command> \n 
Usage: \n ${helpTxt}`
}
if (!argCommand) {
  console.log(printHelp());
  process.exit(0)

}
if (!availableCommands.map((availableCommand) => availableCommand.value).includes(argCommand)) {
  console.error(`Unknown command: ${argCommand} isn't a supported command \n ${printHelp()}`)
  process.exit(1)
}

/*
* return [] if invalid or empty or json not an array */
const loadNotes = (filename) => {
  let fileFullPath = path.join(__dirname, filename);
  try {
    let notesTxt = fs.readFileSync(fileFullPath, 'utf8');
    let parsedJSON = JSON.parse(notesTxt);
    let isNotesArray = Array.isArray(parsedJSON);
    if(!isNotesArray) {
      // This's not a pure function, it has a side effect
      console.log("JSON file is not an array");
    }
    return isNotesArray ? parsedJSON : [];
  } catch (e) {
    if (e.code === "ENOENT") {
      // This's not a pure function, it has a side effect
      console.error("File doesn't exist");
    } else {
      // This's not a pure function, it has a side effect
      console.error("Invalid json file");
    }
    return [];
  }
}
console.log("Notes: ", loadNotes("notes.json"));
