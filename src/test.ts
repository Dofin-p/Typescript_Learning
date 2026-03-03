export const test = () =>{

//     const name:string = "Mike";
//     const age:number = 25;
//     const isStudent:boolean = false;
//     const hobbies:string[] = ["Reading", "Programming", "Videogeme"];
//     const address:object ={
//         street: "123 main St",
//         city: "Los",
//         state:"CA"
//     };

//     const today:Date = new Date();
//     const none:null = null;
//     const notDefined:undefined = undefined;
//     const random:any = "Hello!";

//     //union型
//     const gender: "male" | "famele" = "male";
//     const value: string | number | null = "HelloWorld"

// const reverseArray = (arr: string[]): string[] => {
// //     const reversedArray: string[] = [];

// //     for (let index = 0; index < arr.length; index++) {
// //         reversedArray.push(arr[arr.length - 1 -index]);
        
// //     }

// //     return reversedArray;

// //  }
// //  console.log(reverseArray(["a", "b", "c"]));

// const user = {
//     name:"Mike",
//     userID: 1,
//     age: 25,
//     email: "sample@gmail.com",
//     isActive: true
// }
// interface UserProps{
//     name: string;
//     userID: number;
//     age: number;
//     email: string;
//     isActive: boolean;
// }

// interface AdminUser extends UserProps {
//     role: string;
// }

// const createAccount = (accountInfo: AdminUser) =>{

// }
// createAccount({
//     name:"Mike",
//     userID: 1,
//     age: 25,
//     email: "sample@gmail.com",
//     isActive: true,
//     role: "Sinior"
// });

//  class User{
//     name: string;
//     userID: number;
//     age: number;
//     email: string;
//     isActive: boolean;

//     constructor(name: string, userID: number, age: number, email: string, isActive: boolean){
//         this.name = name;
//         this.userID = userID;
//         this.age = age;
//         this.email = email;
//         this.isActive = isActive;
//     }

//     public getProfile(): string {
//         return `Name: ${this.name}, Age: ${this.age}`;
//     }

//     static sayHello(): void {
//         console.log("Hello, welcome to TypeScript!");
//     }
//  }

//     const user = new User("Mike", 1, 25, "mike@example.com", true);
//     // user.getProfile();
//     User.sayHello();

//   const foo = (arg: string): string=> {
//     return arg;
//   }
    const foo = <T>(arg: T): T => {
        return arg;
    }

    foo<string>("Hello");

}






