const sumAll = function(a, b) {
    if (typeof(a) != 'number' || typeof(b) != 'number') {
        return 'ERROR';
    } else if (a % 1 != 0 || b % 1 != 0 || a < 0 || b < 0) {
        return 'ERROR';
    }

    if (b < a) {
        let tmp = b;
        b = a;
        a = tmp;
    }

    let sum = 0;
    for (let i = a; i <= b; i++) {
        sum += i;
    }

    return sum;
};

// Do not edit below this line
module.exports = sumAll;
