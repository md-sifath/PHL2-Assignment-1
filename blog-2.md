Generic in TypeScript help us to write reusable code with type safety.Once we write a function or component using Generic, then we use that function or component with different type of Data.

Example:
const getResult => <T>(value : T):T {
return value;
}

cosnt num = getResult(10);
const name = getResult("Abdur Rahim");

Here, we can see that , we can call the same function with diffrent types of data.So, we do not need to write the same function twice for number and string type. Generic also keep the type correct.
