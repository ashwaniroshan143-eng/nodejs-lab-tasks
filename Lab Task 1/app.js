// Step 1: Read JSON file using require
const users = require('./user.json');

// Step 2: Print all user details
console.log("User Details:");
users.forEach((user, index) => {
    console.log(`User ${index + 1}`);
    console.log("Name:", user.name);
    console.log("Age:", user.age);
    console.log("Skills:", user.skills.join(", "));
    console.log("----------------------");
});

// Step 3: Convert JS object to JSON string
const newUser = {
    name: "Priya",
    age: 24,
    skills: ["React", "MongoDB"]
};

const jsonString = JSON.stringify(newUser, null, 2);

console.log("Converted JSON String:");
console.log(jsonString);