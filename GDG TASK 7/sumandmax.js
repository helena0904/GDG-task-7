var sumAndMax = (...numbers) => {
    var sum = 0
    var max = numbers[0]

    for (var i = 0; i < numbers.length; i++) {
        sum += numbers[i]
        if (numbers[i] > max) {
            max = numbers[i]
        }
    }

    return { sum: sum, max: max }
}

// Example usage
var result = sumAndMax(4, 7, 2, 10, 5)
console.log("Sum and Max:", result)