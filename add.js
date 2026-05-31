//1

var fiveNum = [8, 6, 10, 4, 7];

console.log("//////////////-----------------")
//2

console.log(fiveNum[0]);

console.log("//////////////-----------------")
//3

console.log(fiveNum[4]);

console.log("//////////////-----------------")
//4

console.log(fiveNum.length);

console.log("//////////////-----------------")
//5

console.log(fiveNum);

console.log("//////////////-----------------")
//6

var maxNum = fiveNum[0];

for(let i = 0; i < fiveNum.length; i++){
    if(fiveNum[i] > maxNum){
        maxNum = fiveNum[i];
    }else{
        continue;
    }
}

console.log(maxNum);

console.log("//////////////-----------------")
//7

var minNum = fiveNum[0];

for(let i = 0; i < fiveNum.length; i++){
    if(fiveNum[i] < minNum){
        minNum = fiveNum[i];
    }else{
        continue;
    }
}

console.log(minNum);

console.log("//////////////-----------------")
//8

var sumNum = 0;

for(const zxc of fiveNum){
    sumNum += zxc
}

console.log(sumNum)

console.log("//////////////-----------------")
//9

var centreNum = 0;

for(const zxc of fiveNum){
    centreNum += zxc
}

console.log(centreNum / fiveNum.length) 

console.log("//////////////-----------------")
//10

var parseNum = 0;

for(const zxc of fiveNum){
    if(zxc % 2 === 0){
        parseNum ++
    }else{
        continue;
    }
}

console.log(parseNum);

console.log("//////////////-----------------")
//11

var notParseNum = 0;

for(const zxc of fiveNum){
    if(zxc % 2 !== 0){
        notParseNum ++
    }else{
        continue;
    }
}

console.log(notParseNum);

console.log("//////////////-----------------")
//12

var sitys = ["Berlin", "Kiev", "Paris", "Bovaria", "London",]

//13

var neededSity = "Bovaria";

for(let i=0; i < sitys.length; i++){
    if(sitys[i] === neededSity){
        console.log(`Місто чнайдено воно знаходится ${i+1} в списку`)
    }
}

console.log("//////////////-----------------")
//14

for(let i=sitys.length-1; i >= 0; i --){
    console.log(sitys[i]);
}

console.log("//////////////-----------------")
//15

var mark = [11, 12, 4, 6, 10, 5, 11, 9, 6, 4, 7, 12];

//16

var goodMark = 0;

for(const zxc of mark){
    if(zxc > 10){
        goodMark++
    }else{
        continue;
    }
}

console.log(goodMark)

console.log("//////////////-----------------")
//17

var names = ["Adolf", "Hermann", "Heinrich", "Joseph", "Rudolf", "Martin"];

//18

var longName = names[0]

for(const zxc of names){
    if(zxc.length > longName.length){
        longName = zxc;
    }
}

console.log(longName);

console.log("//////////////-----------------")
//19

var namesLeght = 0

for(const zxc of names){
    namesLeght += zxc.length
}

console.log(namesLeght);

console.log("//////////////-----------------")
//20

var clone = [];

for(const zxc of names){
    clone.push(zxc)
}

console.log(clone)