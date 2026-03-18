function isDivisibleBy3(number) {
    if (number % 3 === 0) {
        return true
    } else {
        return false
    }
}

for (var i = 20; i <= 40; i++) {
    if (isDivisibleBy3(i)) {
        console.log(i + " is divisible by 3: true")
    } else {
        console.log(i + " is divisible by 3: false")
    }
}