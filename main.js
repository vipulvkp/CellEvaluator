// Imports and dependecy 
const { parseInputStream, parseCells, tokenizeCells } = require('./parseInput/parseInputHelper');
const { evaluateAll } = require('./evaluation/evaluationHelper');


//global variable initializations
var globalNumOfRows = null;
var globalNumOfCols = null;


// MAIN Entry points
function format_number(x) {
  // Problem stmt says. to use floating points upto 5 places
  return Number(x).toFixed(5);
}

// just a standard function to print output in desired semantics
function print_output(n, m, values) {
  process.stdout.write(`${n} ${m}\n`);
  for (const v of values) {
    process.stdout.write(`${format_number(v)}\n`);
  }
}

// Entry Point
// Request to go through the comments in this function
// as this function wires up all other helper functions and gives a good high level idea of program flow
function mainFunctionFromStdin() {
  let finalInputFromStdIn = '';
  // not sure, if I have to take care of the character set  .
  // using utf-8, since no specific character set  was mentioned in problem description
  process.stdin.setEncoding('utf8');

  // basic event registration on input stream on every chunk
  // also once the chuck is fully received.
  // as user types and enters, each chunk is received and added to finalInputFromStdIn
  process.stdin.on('data', chunk => { finalInputFromStdIn += chunk; });
  // once the user is done entering inputs, EOF signal will be received and "end" even will be fired
  process.stdin.on('end', () => {
    try {
    	// parse input stream and return num of rows and columns
      const { numOfRows, numOfCols } = parseInputStream(finalInputFromStdIn);
      // now convert the input buffer into a standed 1 D array that holds ordered cell values
      // cells array will look like
      // [
			// 	  "100",        // A1
			// 	  "A1 2 +",     // A2
			// 	  "3 4 *",      // A3
			// 	  "A3 A2 +",    // B1
			// 	  "5",          // B2
			// 	  "B2 A1 /"     // B3
			// ]
      const cells = parseCells(finalInputFromStdIn, numOfRows, numOfCols);
      // get tokens
      // convert cells aray into tokenized array.
      // I am considering " " space as token delimiter
      // tokens array would look like
      // [
			//   ["100"],            // A1
			//   ["A1","2","+"],     // A2
			//   ["3","4","*"],      // A3
			//   ["A3","A2","+"],    // B1
			//   ["5"],              // B2
			//   ["B2","A1","/"]     // B3
			// ]
      const tokens = tokenizeCells(cells);
      // start evaluation of all cells
      // Please note, evaluateAll calls evaluateCell
      // The core Depth First search for each node visit is defined in evaluateCell function
      const values = evaluateAll(numOfRows, numOfCols, tokens);
      print_output(numOfCols, numOfRows, values); // output "n m" as columns rows
    } catch (err) {
      process.exitCode = 1; // Consumer service can track non zero exit codes for better error management
    }
  });
}

// module exports if you want to call it from some other service/helper code

module.exports = { mainFunctionFromStdin };

if (require.main === module) {
  mainFunctionFromStdin();
}




