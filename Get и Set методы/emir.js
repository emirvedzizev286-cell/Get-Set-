// class cars {
//     constructor(newmarka,newmodel,newage,newcollor, newkuzov = 200, newprice = 1000000){
//         this.type = "Автомобиль"
//         this.marka = newmarka;
//         this.model = newmodel;
//         this.age = newage;
//         this.collor = newcollor;
//         this.kuzov = newkuzov;
//         this.price = newprice;
//     }
//     get markaInfo(){
//         return this.marka
//     }


//     set markaInfo(value){
//         this.marka = value
//     }


//     get priceInfo(){
//         return this.price
//     }

//     set priceInfo(value){
//        this.price = value
//     }
// }
// let carsos = new cars ('mers', 'cls')
// carsos.markaInfo = "lada"
// console.log(carsos.markaInfo);
// carsos.priceInfo = '10000nsc'
// console.log(carsos);


class Studen{
   constructor(name, Lastname, group,age){
    this.name = name
    this.Lastname = Lastname
    this.group = group
    this.age = age
   }

   set nameInfo(neWName){
    if(neWName .length < 4){
     return   alert ("слишком короткое имя")
    }
    this.name = neWName
   }


   set ageInfo(newage){
    if(newage.length < 18){
        return alert ("слишком маленлький возрост")
    }
    this.age = newage
   }
}
let Student  = new Studen ("maga", "magaev", 25)
Student.nameInfo = "Чанган"
Student.age = 15
console.log(Student);



