// CSRF token generator
// Now requires data and will check to see if the data has been five minutes passed the last token generation.
export const generateCSRFToken = function (data) {
  try {

    if(!tokenCoolDownCheck(data)[0]){
      throw new Error('Has not been five minutes yet. Please wait for another token.');
    }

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
    return tokenValue;
  } catch (e) {
    console.log(
      `An error happened trying to generate a CSRF token ${e.message}`
    );
  }
}

// SPrint B2 Part 2:
// Adding rate limiting.
const tokenCoolDownCheck = function (date) {
  date = parseInt(date);
  let fiveMinutes = 300000; // In milliseconds
  let currentDate = Date.now();

  // Here we calculate the minutes user has to wait yet.
  let minutesToWait = (
    (date + fiveMinutes - currentDate) /
    (300000 / 5)
  ).toPrecision(1);

  if (date + fiveMinutes < currentDate) {
    return [true, minutesToWait];
  } else {
    return [false, minutesToWait];
  }
}
