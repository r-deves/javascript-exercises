const removeFromArray = function(arr) {
    let otherArgs = Array.from(arguments).slice(1);
    let result = arr.slice();
    return result.filter(item => !otherArgs.includes(item));
};

// Do not edit below this line
module.exports = removeFromArray;
