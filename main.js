function upperCaseKeys(users) {
    var data = [
        { name: "Ali", age: 25, country: "Uzbekistan" },
        { name: "Vali", age: 22, country: "Turkey" },
        { name: "Gani", age: 30, country: "USA" },
        { name: "Hasan", age: 28, country: "Germany" },
        { name: "Olim", age: 35, country: "Japan" },
    ];
    for (var index in data) {
        var user = data[index];
        for (var key in user) {
            var upperKey = key.toUpperCase();
            if (key !== upperKey) {
                user[upperKey] = user[key];
                delete user[key];
            }
        }
    }
    console.log(data);
}











// function arr(numbers: number[]): number {
//     let result = 0;
//     for (const num of numbers) {
//       result += num
//     }
//     return result;
// }
// console.log(arr([13, 12, 13]));
// function arr(numbers: number[]): number {
//     let result = 0;
//     for (let i = 0; i < numbers.length; i++) {
//         if(numbers[i] != undefined) {
//           result += numbers[i] ?? 0
//         } else {
//           result += 0
//         }
//     }
//     return result;
// }
// console.log(arr([13, 12, 13]));
