// Project 1: Complete Contact Management System

// Contact list array
let contacts = [
  { name: "Arun", phone: "9876543210", email: "arun@example.com", address: "Chennai" },
  { name: "Priya", phone: "8765432109", email: "priya@example.com", address: "Coimbatore" },
];

// Display contact details using destructuring
function displayContact({ name, phone, email, address }) {
  console.log(`Name: ${name}, Phone: ${phone}, Email: ${email}, Address: ${address}`);
}

// Add multiple contacts using rest
function addMultipleContacts(...newContacts) {
  contacts.push(...newContacts);
}

// Spread - merge new list with existing
const newContacts = [
  { name: "Kavin", phone: "7654321098", email: "kavin@example.com", address: "Madurai" }
];
contacts = [...contacts, ...newContacts];

// Show all contacts
console.log("\n--- Contact List ---");
contacts.forEach(contact => displayContact(contact));

// Using call/apply/bind
const showUtil = {
  showDetails: function () {
    console.log(`Using call/apply/bind: ${this.name} - ${this.phone}`);
  }
};

const person = { name: "Gokul", phone: "3210987654" };
showUtil.showDetails.call(person);
showUtil.showDetails.apply(person);
const boundFunc = showUtil.showDetails.bind(person);
boundFunc();