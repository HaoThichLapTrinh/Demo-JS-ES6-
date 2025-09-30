//Khai báo const pi = 3.14 và let r = 5,
// tính chu vi & diện tích hình tròn.

//Viết arrow function isEven(n) trả về true nếu n chẵn.

//Tạo biến name và age, in ra câu:
//Xin chào, tôi là Hào, năm nay 22 tuổi.
const pi= 3.14;
let r = 5;

let name = "Hao";
let age = 22;

//tinh chu vi hinh tron
const chuVi = 2 * pi * r;
 
//dien tich hinh tron
const dienTich = pi * r * r

const isEven = (n) => n % 2=== 0;


//Ket qua
console.log(`Ban kinh: ${r}`);
console.log(`Chu vi: ${chuVi}`);
console.log(`Dien tich: ${dienTich}`);

//neu chan la true; le la false
console.log(isEven(4)); 
console.log(isEven(7)); 

//in ra cau Xin chào, tôi là Hào, năm nay 22 tuổi. = dùng template literal. 
console.log(`Xin chao, toi la ${name}, nam nay toi ${age} tuoi`)