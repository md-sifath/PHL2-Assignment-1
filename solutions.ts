//Problem 1 :
const filterEvenNumbers = (numbers: number[]): number[] => {
  const evenNumbers = numbers.filter((value) => {
    return value % 2 == 0;
  });
  return evenNumbers;
};

//Problem 2
const reverseString = (str: string): string => {
  let rev_string: string = "";
  for (let i: number = str.length - 1; i >= 0; i--) {
    rev_string += str[i];
  }
  return rev_string;
};

//Problem-3
type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): string => {
  if (typeof value === "string") {
    return "String";
  }
  return "Number";
};

//Problem-4
const getProperty = <X>(obj: X, key: keyof X) => {
  return obj[key];
};

//Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
const toggleReadStatus = (book: Book) => {
  return {
    ...book,
    isRead: true,
  };
};

//Problem 6
class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

//problem -7
const getIntersection = (array1: number[], array2: number[]) => {
  const commonNumber = array1.filter((value) => array2.includes(value));
  return commonNumber;
};
