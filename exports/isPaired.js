/**
 * Given a string containing brackets
 * [], {}. (),
 * verify that any and all pairs are matched
 * and nested correctly.
 */
const isPaired = (s) => {
  if (typeof s !== "string") throw new Error("Invalid input");

  // Hashmap of brackets to refer to.
  const bracketMap = new Map();
  bracketMap.set(")", "(");
  bracketMap.set("]", "[");
  bracketMap.set("}", "{");

  // Open brackets for O(1) look up to add to stack
  const openSet = new Set();
  openSet.add("(");
  openSet.add("[");
  openSet.add("{");

  // A stack of the last brackets seen.
  // The closting bracket we come across
  // Should check if the stacks top most is the closting bracket
  // Ensuring it open-closes brackets in the proper order.
  let stack = [];

  for (let i = 0; i < s.length; i++) {
    // if its a closing bracket...
    if (bracketMap.has(s[i])) {
      // Last opening bracket seen in stack...
      const openBracket = stack.pop();

      // Check if its the proper opening bracket for this closing bracket.
      if (bracketMap.get(s[i]) !== openBracket) {
        return false;
      }
    }
    // Not a closing bracket.
    else if (openSet.has(s[i])) {
      stack.push(s[i]);
    }
  }

  // Ok if any opening did not get a closing bracket
  // Than its also a fail.
  if (stack.length > 0) return false;

  // If nothing failed after loop its a proper matching bracket(s)!
  return true;
};

module.exports = { isPaired };