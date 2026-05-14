//Type any is a TypeSrcipt Hole.
Typescript Give us strict Type safety and protect our code from bugs. But When we assign "any" type to a variable, then typeScript does not check the type of that variable. Because it's destroy the type-checking system.

Example:
const name : any = "Sifat";

name = 10;
name = {};

Here, we can assign any type of value to the name, and it's does not throw an error, cause name is "any" type.

Another Example :
const age : number = 10;
age = "hello" // throw an Error
But with "any",
const age : any = 10;
age = "hello" // No Error

This is the reasone it is labled as "Type hole".

//Unkonwn
Unknown is the safer version for unpredictable data. Cause When we use Unknow to a varibale, Typescript force us to the check the type before we can use that value.
Example:
const name:unknown = "Sifat"
name.toUpperCase() // throw an Error,

Here, TypeScript does not know the value of name is "string" or not.So we must need to check the type of this value before using.

This is the reasone Unkonwn is safe for Unpredictable data.

// Type Narrowing
Sometimes in Typescript we assign more than one type to a variable, Typescript become confused about which exact type the variable is.Then we check the type of that variable to make it more specific. It is called Type Narrowing.
Example:
const value : string | number;

Here,Typescript will be confuse, cause value can be string or number. Now we nedd to check,

typeof value === "string",

after the check,typeScript will be sure that now value is a string.It is called type narrowing becasue TypeScript narrowed the type from string or number to string.
