// Task 1: Destructuring and object access

const person = {
  name: "Arun",
  age: 21,
  location: "Coimbatore",
  contact: {
    phone: "9876543210",
    email: "arun@example.com"
  }
};

// Object destructuring
const { name, age, location, contact } = person;
const { phone, email } = contact;

console.log("Name:", name);
console.log("Age:", age);
console.log("Location:", location);
console.log("Phone:", phone);
console.log("Email:", email);

// Dot notation and bracket notation
console.log("Dot Notation:", person.contact.phone);
console.log("Bracket Notation:", person["contact"]["email"]);