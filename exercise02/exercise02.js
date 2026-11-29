// let array =  [ "c","s","c","2","6","1" ];
// console.log(`Mãng gốc:`,array);
// console.log(`Mãng đã đảo:`,array.reverse().join(""));

// // Bài 2: In ra số “ký tự số” trong mảng.
// console.log("------------Bài 2-------------");
// let countNum = 0;
// for(let i in array){
//     if(array[i] >= "0" && array[i] <= "9"){
//        countNum++;
//     }
// };
// console.log("Số ký tự số trong mảng:", countNum);

// // Bài 3: Viết một chương trình để đếm số ký tự trong một chuỗi.
// console.log("------------Bài 3-------------");
// let st = "Hello Word";
// let countSt = 0;
// for(let i of st){
//        countSt++;
//     };
// console.log("Chuỗi:", st);
// console.log("Độ dài Chuỗi :", st.length);
// console.log("Số ký tự  trong chuỗi:", countSt);

// // Bài 4: Viết một chương trình nhập vào 2 chuỗi, sau đó kiểm tra xem hai chuỗi có giống nhau hay không.
// console.log("------------Bài 4-------------");
// let st1 = prompt("Nhập chuỗi 1 (cho bài 4)");
// let st2 = prompt("Nhập chuỗi 2 (cho bài 4)");
// if(st1.trim() === st2.trim()){
//     console.log("Hai chuỗi bạn nhập giống nhau");
// }else {
//     console.log("Hai chuỗi bạn nhập không giống nhau")
// };

// Bài 5: Viết chương trình nhập vào một mảng ký tự, tìm tất cả các ký tự trong mảng là (-) và thay thế các ký tự này bởi ký tự ( _ )
let st3 = [];
let st4 = [];
for(let i =1 ; i <= 4;i++){
    st3.push(prompt("Hãy nhập kí tự cho mảng(mảng có phải có kí tự (-))"));
};
console.log(st3);
for(let i in st3){
            st4.push(st3[i].replaceAll("-","_"));


}
console.log(st4);

