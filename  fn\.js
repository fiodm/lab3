const api = {
    fn1: value => [value],
    fn2(value1, value2) {
        return [value1, value2];
    },
    fn3(a, b, c) {
        return [a, b, c];
    },
    fn4(a, b, c, d) {
        return [a, b, c, d];
    },
};
function analyzeFunctions(target) {
    const methodsInfo = [];
    for (const prop in target) {
        if (typeof target[prop] === 'function') {
            methodsInfo.push([prop, target[prop].length]);
        }
    }
    return methodsInfo;
}
console.log(analyzeFunctions(api));
