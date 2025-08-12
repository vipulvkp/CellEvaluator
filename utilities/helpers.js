
// this is important because i can use these functions
// to get index from a label and vice versa
// this is based on simple mathematical pattern
// where index = rowIndex  NUM_COLS + colIndex


// converts a Humn readable cell label like B3 into a 0-based index in my 1d array.
// Row-major flattening formula:
//   rowIndex = (rowLetter - 'A')          // A→0, B→1, ...
//   colIndex = (colNumber - 1)            // 1→0, 2→1, ...
//   index    = rowIndex  NUM_COLS + colIndex

// Example (NUM_COLS = 3):
//   "A1" -> row=0, col=0 -> idx = 03+0 = 0
//   "A3" -> row=0, col=2 -> idx = 03+2 = 2
//   "B1" -> row=1, col=0 -> idx = 13+0 = 3
//   "B3" -> row=1, col=2 -> idx = 13+2 = 5
function getIndexFromLable(lable) {
  const label = String(lable).trim().toUpperCase();
  const m = label.match(/^([A-Z])(\d+)$/);
  const rowLetter = m[1];
  const colStr = m[2];
  const rowIndex = rowLetter.charCodeAt(0) - 'A'.charCodeAt(0); 
  const colNumber = parseInt(colStr, 10);                       
  const colIndex = colNumber - 1; 
  const index = rowIndex  globalNumOfRows + colIndex;
  return index; 
}

// Using below formula to get label from indexes
// compute rowIndex, colIndex via division and modulo by number of colum
// build rowLetter and colNumber
// return `${rowLetter}${colNumber}`
// these are basic excel sheet formulas to get lable from row indexes and columnar indexes
// Please note, indexing starts from 0

function getLableFromIndex(index){
	if (gNumOfRows == null || globalNumOfRows == null) {
    throw new Error('Grid dimensions are not initialized. Call parse_dimensions first.');
  }
  const total = gNumOfRows  globalNumOfRows;
  if (!Number.isInteger(index) || index < 0 || index >= total) {
    throw new Error(`Index out of range: ${index} (total cells=${total})`);
  }
  const rowIndex = Math.floor(index / globalNumOfRows); // 0-based
  const colIndex = index % globalNumOfRows;             // 0-based
  const rowLetter = String.fromCharCode('A'.charCodeAt(0) + rowIndex);
  const colNumber = colIndex + 1;                  // 1-based
  return `${rowLetter}${colNumber}`;
}



