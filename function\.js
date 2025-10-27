
function getRandomIndex(maxValue) {
  return Math.floor(Math.random() * maxValue);
}
function createSecretKey(symbolCount, symbols) {
  let keyBuilder = '';
  for (let position = 0; position < symbolCount; position++) {
    const randPos = getRandomIndex(symbols.length);
    keyBuilder += symbols.charAt(randPos);
  }
  return keyBuilder;
}
const alphabetSet = 'abcdefghijklmnopqrstuvwxyz0123456789';
const generatedKey = createSecretKey(16, alphabetSet);

console.log(generatedKey);
