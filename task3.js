// Task 3: call(), apply(), bind()

const contactUtil = {
  show: function () {
    console.log(`Name: ${this.name}, Phone: ${this.phone}`);
  }
};

const contact = {
  name: "Meena",
  phone: "7654321098"
};

// call()
contactUtil.show.call(contact);

// apply()
contactUtil.show.apply(contact);

// bind()
const boundShow = contactUtil.show.bind(contact);
boundShow();  // permanently bound to 'contact'