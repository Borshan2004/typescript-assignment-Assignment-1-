//problem 1

const filterEvenNumbers = (a:number[]):number[]=>{

    return a.filter(a=>a%2==0)

}


//problem 2

const reverseString =(value:string):string=>{

    const reversenumber = value.split("").reverse().join("")

    return reversenumber
}



//problem 3

type StringOrNumber =string|number;
    
const checkType = (value:StringOrNumber):string=>{

    if(typeof(value)==="string"){
        return "String"
    }
    else {
        return "Number"
    }

}



//problem 4


const getProperty = <T>(obj:T,key:keyof T) =>{

    return obj[key];

}


//problem 5

interface Book {
    title:string;
    author:string;
    publishedYear:number;
}

interface BookExtra extends Book{
    isRead:boolean;
}

const toggleReadStatus = (value:Book):BookExtra=>{

    return {...value,isRead:true}

}



//problem 6

class Person{
    name:string;
    age:number;

    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }

}

class Student extends Person{
    grade:string;

    constructor(name:string,age:number,grade:string){
        super(name,age);
        this.grade=grade;
    }

    getDetails():string{
        const value= `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
        return value;

    }
}


//problem 7

const getIntersection = (arr1: number[], arr2: number[]): number[] => {


   return  arr1.filter(element => arr2.includes(element) )



}