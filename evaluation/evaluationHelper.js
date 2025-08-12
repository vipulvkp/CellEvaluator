// Evaluation helper functions
// checks if the cell contains pure integer: like "123"
function isNumberToken(t) {
  return /^\d+$/.test(t);
}
// checks if the cell contains expression. like "A1 + A2/2"
// using a basic regex which detects alpha-numeric
// might not cover all use cases
// Please note, it will not match lowercase lable like "b1"
// it will only match upper case lable like "B1"
function isCellRefToken(t) {
  return /^[A-Z]\d+$/.test(t);
}
// basic function to check valid ops
function isOp(t) {
  return (
    t === '+' ||
    t === '-' ||
    t === '*' || 
    t === '/'
  )
}
// apply mathematical operation based on operator
function applyOp(op, left, right, label) {
  if (op === '+') return left + right;
  if (op === '-') return left - right;
  if (op === '*') return left * right;
  if (op === '/') {
    return left / right;
  }
  throw new Error(`Bad operator '${op}'`);
}

// Actual evaluate cell function starts here
// Please note, state variable is initialed with "unvisited" for each cell to being with.
// the above initialization is done in evaluateAll function.
// NOTE: this is recursice function
// with each recursive call, I am maintaining a memoized result of each cell to make sure
// computation happens only once for each cell. Since we might revisit cells multiple times
// Example: while evaluating B3 which has value "A1+A2", I dont need to re-evaluate A1 and A2 and instead use their
// memoized value to calculate final value of B3. 
// Basic DFS with recursion and memoized cache
// Please note, the values parameter holds the evaluated array
// state parameter is just a tracker array to check visited, unvisited, done nodes. Using enum for this
// 0 => unvisited, 1 => visited, 2 => Done
// Please note we are using two stack here. (Stacks are represented as simple array with push and pop)
// 1. cycleDetectionStack => used for cycle reporting
// 2. expressionEvaluatorStack => simple expression evaluation based on stack
function evaluateCell(index, tokenizedArray, values, state, cycleDetectionStack = []) {
  if (state[index] === STATE.DONE) return values[index];

  if (state[index] === STATE.VISITING) {
    // Build a human-friendly cycle message
    const start = cycleDetectionStack.indexOf(index);
    const cycleIndices = start >= 0 ? cycleDetectionStack.slice(start).concat(index) : [index, index];
    const cycleLabels = cycleIndices.map(i => getLableFromIndex(i));
    throw new Error(`Cycle detected: ${cycleLabels.join(' -> ')}`);
  }

  state[index] = STATE.VISITING;
  cycleDetectionStack.push(index);

  const label = getLableFromIndex(index); // this is helpfull here as i can get label here 
  const expr = tokenizedArray[index];
  if (!expr || expr.length === 0) {
    throw new Error(`Empty expression at ${label}`);
  }

  const expressionEvaluatorStack = [];
  for (let t of expr) {
    if (isNumberToken(t)) {
      expressionEvaluatorStack.push(parseFloat(t));
    } else if (isCellRefToken(t)) {
      const refindex = getIndexFromLable(t);
      const refVal = evaluateCell(refindex, tokenizedArray, values, state, cycleDetectionStack);
      expressionEvaluatorStack.push(refVal);
    } else if (isOp(t)) {
      if (expressionEvaluatorStack.length < 2) {
        throw new Error(`Malformed RPN at ${label}: operator '${t}' needs 2 operands`);
      }
      const right = expressionEvaluatorStack.pop();
      const left = expressionEvaluatorStack.pop();
      const out = applyOp(t, left, right, label);
      expressionEvaluatorStack.push(out);
    } else {
      throw new Error(`Unknown token '${t}' at ${label}`);
    }
  }

  if (expressionEvaluatorStack.length !== 1) {
    throw new Error(`Malformed RPN at ${label}: expressionEvaluatorStack ended with ${expressionEvaluatorStack.length} items`);
  }

  const val = expressionEvaluatorStack[0];
  values[index] = val;
  state[index] = STATE.DONE;
  cycleDetectionStack.pop(); // If all good, pop out from cycleDetectionStack
  return val;
}

function evaluateAll(numOfRows, numOfCols, tokenizedCellsArray) {
  const total = numOfRows * numOfCols;
  if (!Array.isArray(tokenizedCellsArray) || tokenizedCellsArray.length !== total) {
    throw new Error(`Token array length mismatch: expected ${total}, got ${tokenizedCellsArray?.length}`);
  }
  const values = Array(total).fill(null);
  const state = Array(total).fill(STATE.UNVISITED);
  for (let i = 0; i < total; i++) {
    if (state[i] !== STATE.DONE) evaluateCell(i, tokenizedCellsArray, values, state, []);
  }
  return values;
}
