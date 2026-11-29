// Bài 1: Viết chương trình khởi tạo nhập vào một mảng số nguyên gồm 10 phần tử. Chương trình thực hiện tính và hiển thị xem có bao nhiêu số nguyên lớn hơn hoặc bằng 10.
console.log("--------------bài 1-------------------");
let array=[];
// for (let i = 0; i < 10; i++) {
//     a.push(+prompt(`Nhập phần tử thứ ${i + 1} của mảng Chính:`));
// }
for(let i = 1;i <= 10; i++){
    array.push(Math.floor(Math.random()*41-10))
};
//********Để dễ quan sát em thay nhập mảng bằng 1 mảng random để dễ cho việc quan sát*****
const arrayGreater10 = array.filter(num => num >= 10);
console.log(`Mảng ban đầu là:`,array)
console.log(`Các phần tử lớn hơn 10 là:`,arrayGreater10);
console.log(`Số phần tử lớn hơn 10 là:`,arrayGreater10.length);

//Bài 2:  Chương trình hiển thị ra được phần tử có giá trị lớn nhất trong mảng và vị trí của phần tử đó.
console.log("--------------bài 2-------------------");
console.log(`Giá trị lớn nhất trong mảng là:`,Math.max(...array));
console.log(`Vị trí của giá trị lớn nhất trong mảng là:`,array.indexOf(Math.max(...array)));

// Bài 3: Hiển hiện giá trị lớn nhất trong mảng đó và giá trị trung bình của các phần tử trong mảng.
console.log("--------------bài 3-------------------");
console.log(`Giá trị lớn nhất trong mảng là:`,Math.max(...array));
const average = array.reduce((total,num) => total + num,0) / array.length;
console.log(`Giá trị trung bình của các phần tử trong mảng là:`, average);

// Bài 4:đảo ngược các phần tử trong mảng đó.
console.log("--------------bài 4-------------------");
console.log(`Mảng sau khi dảo ngược là:`,array.reverse());

// Bài 5: Viết chương trình đếm số nguyên âm trong một chuỗi.
console.log("--------------bài 5-------------------");
const negative = array.filter(num => num <0)
console.log(`Các phần tử số âm là:`,negative);
console.log(`Số lượng phần tử số âm là:`,negative.length);

// Bài 6:Nhập phần tử số nguyên và tìm xem số đó có nằm trong mảng số nguyên không? Nếu có thuộc mảng số nguyên thì in ra "Number X is in the array" còn lại in ra "Number X is not in the array".
console.log("--------------bài 6-------------------");
let checknum = parseInt(+prompt("Nhập số nguyên cần kiểm tra có trong mảng hay không ( Bài 6)"));
if(array.includes(checknum)){
    console.log(`Number ${checknum} is in the array`);
}else{
    console.log(`Number ${checknum} is not in the array`);
};

// Bài 7:Chương trình sắp xếp mảng theo thứ tự giảm dần và hiển thị ra mảng đã được sắp xếp.
console.log("--------------bài 7-------------------");
console.log(`Mảng sau khi được sắp xếp Giảm dần là:`,array.sort((a,b) => b - a));

// Bài 8: Viết chương trình khởi tạo nhập vào 2 mảng số nguyên gồm 10 phần tử, gọi là mảng a và b. Mảng c là một mảng được khai báo gồm 20 phần tử số nguyên. Chương trình sẽ lưu các phần tử được nối từ hai mảng b và a vào mảng c. Hiển thị mảng c.
console.log("--------------bài 8-------------------");
let a = [];
let b = [];
// for (let i = 0; i < 10; i++) {
//     a.push(+prompt(`Nhập phần tử thứ ${i + 1} của mảng a:`));
// }
for(let i = 1;i <= 10; i++){
    a.push(Math.floor(Math.random()*20))
};
//********Để dễ quan sát em thay nhập mảng bằng 1 mảng random để dễ cho việc quan sát*****


// for (let i = 0; i < 10; i++) {
//     b.push(+prompt(`Nhập phần tử thứ ${i + 1} của mảng b:`));
// }
for(let i = 1;i <= 10; i++){
    b.push(Math.floor(Math.random()*20))
};
//********Để dễ quan sát em thay nhập mảng bằng 1 mảng random để dễ cho việc quan sát*****


let c = b.concat(a);

console.log("Mảng a:", a);
console.log("Mảng b:", b);
console.log("Mảng c sau khi nối b và a:", c);