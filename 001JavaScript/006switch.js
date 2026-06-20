// // switch - can be efficient replacement for many else if  statement 

// let day = "Pizza";

// switch (day){
//     case 1:
//         console.log("It's Monday");
//         break;
//     case 2:
//         console.log("It's Tuesday");
//         break;
//     case 3:
//         console.log("It's Wednesday");
//         break;
//     case 4:
//         console.log("It's Thursday");
//         break;
//     case 5:
//         console.log("It's Friday");
//         break;
//     case 6:
//         console.log("It's Saturday");
//         break; 
//     case 7:
//         console.log("It's sunday");
//         break;
//     default :
//         console.log(`${day} is not a day`)   
// }


//  jhallao

let testScore = 85;
let letterGrade;

switch(true){   //  is case is true that code will be executed
    case testScore >= 90:
        letterGrade = 'A';
        break;
    case testScore >= 80:
        letterGrade = 'B';
        break;
    case testScore >= 70:
        letterGrade = 'C';
        break;
    case testScore >= 60:
        letterGrade = 'D';
        break;
    default:
        letterGrade = 'F';
}

console.log(letterGrade);
