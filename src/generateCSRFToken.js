// CSRF token generator
export const generateCSRFToken = function () {
  try {
    // Create an array to hold 32 random bytes
    // 1 byte = 8 bits
    // 8 times 32 = 256 bits
    const array = new Uint8Array(32);
    // Fill the array with cryptographically secure random values
    window.crypto.getRandomValues(array);
    // Convert the array to a hexadecimal string

    let tokenValue = Array.from(array, (b) =>
      b.toString(16).padStart(2, '0')
    ).join('');
    // Validating for if any tokens are duplicated
    for (let i = 0; i < sessionStorage.length; i++) {
      if (sessionStorage[i] === tokenValue) {
        // Lets try again to generate a different token.
        generateCSRFToken();
      }
    }

    return tokenValue;
  } catch (e) {
    console.log(
      `An error happened trying to generate a CSRF token method likely may not be supported in browser ${e.message}`
    );
  }
}