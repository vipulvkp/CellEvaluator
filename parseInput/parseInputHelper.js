
// utility functions

function toLines(inputStream) {
  if (Array.isArray(inputStream)) {
    return inputStream.map(s => String(s)).map(s => s.replace(/\r$/, '')).filter(s => s.trim().length > 0);
  }
  const text = String(inputStream ?? '').replace(/\r/g, '');
  return text.split('\n').map(s => s.trim()).filter(s => s.length > 0);
}

// operational functions
function parseInputStream(inputStream) {
  const lines = toLines(inputStream);
  if (lines.length === 0) throw new Error('Missing dimensions line');
  const parts = lines[0].split(/\s+/);
  if (parts.length < 2) throw new Error('Dimensions line must have two integers: "n m"');
  const cols = parseInt(parts[0], 10); // columns
  const rows = parseInt(parts[1], 10); // rows
  // basic validations to make sure we dont deal wil non negative numRows and numCols.
  // not actually needed. just a safeguard
  if (!Number.isInteger(n) || !Number.isInteger(m) || n <= 0 || m <= 0) {
    throw new Error('Invalid dimensions: n and m must be positive integers');
  }
  // assiging global variables as well.
  globalNumOfCols = n;
  globalNumOfRows = m;
  // return the map
  return {
    numOfRows: rows,
    numOfCols: cols,
  };
}
	
function parseCells(inputStream, numOfRows, numOfCols){
	const lines = toLines(inputStream);
  if (lines.length < 1) throw new Error('Missing input');
  const expected = numOfRows * numOfCols;
  const cells = lines.slice(1); // skip dimensions line
  if (cells.length < expected) {
    throw new Error(`Expected ${expected} cell lines, got ${cells.length}`);
  }
  // Keep exactly the same order
  return cells.slice(0, expected);
}

// Returns tokenized array
// I might have missed some validation around array length.
function tokenizeCells(orderListOfCells) {
	return orderListOfCells.map((line, i) => {
    const s = String(line).trim();
    return s.split(/\s+/);
  });
}



