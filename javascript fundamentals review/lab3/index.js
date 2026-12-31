function findElement(arr, func) {
    for (let element of arr) {
        if (func(element)) {
            return element;
        }
    }
    return undefined;
}