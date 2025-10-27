function convertIpToInt(address = '127.0.0.1') {
    const parts = address.split('.');

    let result = 0;
    for (let i = 0; i < parts.length; i++) {
        const value = parseInt(parts[i], 10);
        result = (result << 8) + value;
    }

    return result;
}

console.log(convertIpToInt('10.0.0.1'));
