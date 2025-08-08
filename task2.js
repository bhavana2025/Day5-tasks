// Task 2: Rest and Spread operators

// Rest - function accepting multiple contacts
function addContacts(...contacts) {
  console.log("Contacts Added:");
  contacts.forEach(contact => {
    console.log(`${contact.name} - ${contact.phone}`);
  });
}

addContacts(
  { name: "Priya", phone: "9998887776" },
  { name: "Kavin", phone: "8887776665" }
);

// Spread - merging two contact arrays
const contacts1 = [
  { name: "A", phone: "111" },
  { name: "B", phone: "222" }
];

const contacts2 = [
  { name: "C", phone: "333" },
  { name: "D", phone: "444" }
];

const allContacts = [...contacts1, ...contacts2];
console.log("\nMerged Contact List:");
allContacts.forEach(c => console.log(c.name, c.phone));