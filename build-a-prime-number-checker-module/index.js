function isPrime(number, divisor = number - 1) {
    //BASE CASE: only divisor === 1
    if (divisor === 1) {
        return true;
    }

    // Found a divisor
    if (number % divisor === 0) {
        return false;
    }

    // Recursive CASE: chech next number 
    return isPrime(number, divisor - 1)
    
}

module.exports = {
    isPrime
}