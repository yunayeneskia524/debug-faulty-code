// =======================
// 1. SYNTAX ERROR
// =======================

// ❌ Salah
// function addNumbers(a, b {
//     return a + b;
// }

// ✅ Benar
function addNumbers(a, b) {
    return a + b;
}


// =======================
// 2. RUNTIME ERROR
// =======================

// ❌ Salah
// let user = null;
// console.log(user.name);

// ✅ Benar
let user = { name: "Yuna" };
console.log("User Name:", user.name);


// =======================
// 3. LOGICAL ERROR
// =======================

// ❌ Salah
// function checkEven(num) {
//     if (num % 2 = 0) {
//         return "Even";
//     } else {
//         return "Odd";
//     }
// }

// ✅ Benar
function checkEven(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}


// =======================
// 4. DEBUGGING DENGAN CONSOLE
// =======================

function testFunction() {
    let a = 5;
    let b = 10;

    console.log("Nilai a:", a);
    console.log("Nilai b:", b);

    let result = addNumbers(a, b);
    console.log("Hasil penjumlahan:", result);

    console.log("Cek angka 4:", checkEven(4));
}