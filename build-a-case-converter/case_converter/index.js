function getUpperCase(string) {
    return string.toUpperCase();
}

function getLowerCase(string) {
    return string.toLowerCase();
}

function getSentenceCase(string) {
    let firstChar = getUpperCase(string[0]);
    let trailingChars = getLowerCase(string.slice(1));

    return firstChar + trailingChars
}

function getProperCase(string) {

    let words = string.split(" ")
    let allWords = words.map(getSentenceCase);

    return allWords.join(" ");
}

module.exports = {
    getUpperCase,
    getLowerCase,
    getSentenceCase,
    getProperCase
};