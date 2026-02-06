// Task 1

class User {
  constructor(name, age) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.age = Number(age);
  }
}

class UserManager {
  #users = [];

  constructor() {
    this.userList = document.querySelector("#user_list");
    this.nameInput = document.querySelector("#input_name");
    this.ageInput = document.querySelector("#input_age");
    this.#initListeners();
  }

  #initListeners() {
    this.userList.addEventListener("click", (event) => {
      if (event.target.classList.contains("delete_btn")) {
        const idToDelete = event.target.getAttribute("data-id");
        this.deleteUser(idToDelete);
      }
    });

    const handleEnter = (event) => {
      if (event.key === "Enter") this.addUser();
    };

    this.nameInput.addEventListener("keydown", handleEnter);
    this.ageInput.addEventListener("keydown", handleEnter);
  }

  addUser() {
    const name = this.nameInput.value.trim();
    const age = Number(this.ageInput.value);

    if (!name || Number.isNaN(age)) {
      alert("Error: empty field");
      return;
    }

    const isExist = this.#users.find(
      (user) => user.name.toLowerCase() === name.toLowerCase(),
    );
    if (isExist) {
      alert("Error: User with this name already exists!");
      return;
    }

    if (age < 0 || age > 120) {
      alert("Error: Wrong age. Age must be between 0 and 120");
      return;
    }

    const newUser = new User(name, age);
    this.#users.push(newUser);

    this.nameInput.value = "";
    this.ageInput.value = "";

    this.#render();
    this.#getStatistic();
  }

  deleteUser(id) {
    this.#users = this.#users.filter((user) => String(user.id) !== String(id));
    this.#render();
    this.#getStatistic();
  }

  #getStatistic() {
    const totalUsersEl = document.querySelector("#total_users");
    const averageAgeEl = document.querySelector("#averageage_users");
    const olderUsersEl = document.querySelector("#older_users");

    const count = this.#users.length;
    totalUsersEl.textContent = count;

    if (count > 0) {
      const totalAge = this.#users.reduce((sum, u) => sum + u.age, 0);
      averageAgeEl.textContent = (totalAge / count).toFixed(1);
    } else {
      averageAgeEl.textContent = "0";
    }

    const olderThan = this.#users
      .filter((u) => u.age > 18)
      .map((u) => u.name)
      .join(", ");

    olderUsersEl.textContent = olderThan || "No Users";
  }

  #render() {
    if (this.#users.length === 0) {
      this.userList.innerHTML = `<li>No Users</li>`;
      return;
    }

    const htmlContent = this.#users
      .map(
        (user) =>
          `<li class="list_item">
          ${user.name}, вік: ${user.age}
          <button class="btn delete_btn" data-id="${user.id}">Delete</button>
        </li>`,
      )
      .join("");

    this.userList.innerHTML = htmlContent;
  }
}

const manager = new UserManager();
const addUserBtn = document.querySelector("#add_user_btn");

addUserBtn.addEventListener("click", () => manager.addUser());

// Task 2

// class Payment {
//   constructor(initialBalance = 5000000000) {
//     this._balance = initialBalance;
//   }

//   pay(amount) {
//     if (amount > this._balance) {
//       alert("Недостатньо коштів!");
//       return false;
//     }
//     this._balance -= amount;
//     return true;
//   }

//   getBalance() {
//     return this._balance.toFixed(2);
//   }
// }

// class CardPayment extends Payment {
//   pay(amount) {
//     const fee = 0.2;
//     return super.pay(amount + fee);
//   }
// }

// class PayPalPayment extends Payment {
//   pay(amount) {
//     const fee = 0.21;
//     return super.pay(amount + fee);
//   }
// }

// const cardAccount = new CardPayment();
// const paypalAccount = new PayPalPayment();

// function processPayment() {
//   const inputSum = document.querySelector("#input_sum");
//   const selectPayment = document.querySelector("#select_payment");
//   const msgPayment = document.querySelector("#payment_msg");
//   const methodPayment = document.querySelector("#payment_method");
//   const sumPayment = document.querySelector("#payment_sum");

//   const amount = parseFloat(inputSum.value);
//   const method = selectPayment.value;

//   if (isNaN(amount) || amount <= 0) {
//     alert("Error: wrong sum");
//     return;
//   }

//   let success = false;
//   let currentBalance = 0;

//   if (method === "card_payment") {
//     success = cardAccount.pay(amount);
//     currentBalance = cardAccount.getBalance();
//     methodPayment.textContent = "Card Payment";
//   } else if (method === "paypal_payment") {
//     success = paypalAccount.pay(amount);
//     currentBalance = paypalAccount.getBalance();
//     methodPayment.textContent = "PayPal Payment";
//   } else {
//     msgPayment.textContent = "Select payment method";
//     return;
//   }

//   if (success) {
//     msgPayment.textContent = `Payment successful! Balance: ${currentBalance}`;
//     sumPayment.textContent = amount;
//     inputSum.value = "";
//   }
// }

// const payBtn = document.querySelector("#pay_btn");
// payBtn.addEventListener("click", processPayment);

class Payment {
  constructor(initialBalance = 500000000) {
    this._balance = initialBalance;
  }

  pay(amount) {
    if (amount > this._balance) return false;
    this._balance -= amount;
    return true;
  }

  getType() {
    return "Generic Payment";
  }
}

class CardPayment extends Payment {
  pay(amount) {
    const fee = 0.2;
    return super.pay(amount + fee);
  }
  getType() {
    return "Card Payment";
  }
}

class PayPalPayment extends Payment {
  pay(amount) {
    const fee = 0.21;
    return super.pay(amount + fee);
  }
  getType() {
    return "PayPal Payment";
  }
}

class PaymentUI {
  constructor() {
    this.paymentMethods = {
      card: new CardPayment(),
      paypal: new PayPalPayment(),
    };

    this.init();
  }

  init() {
    document
      .querySelector("#pay_btn")
      .addEventListener("click", () => this.handlePayment());
  }

  handlePayment() {
    const amount = parseFloat(document.querySelector("#input_sum").value);
    const methodKey = document.querySelector("#select_payment").value;

    const processor = this.paymentMethods[methodKey];

    if (!processor) {
      document.querySelector("#payment_msg").textContent =
        "Select payment method";
      return;
    }

    if (isNaN(amount) || amount <= 0) {
      document.querySelector("#payment_msg").textContent = "Wrong sum";
      return;
    }

    const success = processor.pay(amount);

    if (success) {
      this.renderResult(processor.getType(), amount);
    } else {
      document.querySelector("#payment_msg").textContent =
        "Insufficient funds!";
    }
  }

  renderResult(paymentType, paymentSum) {
    document.querySelector("#payment_msg").textContent = "Payment successful!";
    document.querySelector("#payment_method").textContent = paymentType;
    document.querySelector("#payment_sum").textContent = paymentSum;
    document.querySelector("#input_sum").value = "";
  }
}

new PaymentUI();

// Task 3

class RandomNumberService {
  generate() {
    return Math.floor(Math.random() * 1001);
  }
}

class Statistics {
  calculate(numbers) {
    if (numbers.length === 0) return { min: 0, max: 0, sum: 0, count: 0 };

    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    return {
      count: numbers.length,
      min: Math.min(...numbers),
      max: Math.max(...numbers),
      sum: sum,
    };
  }
}

class RandomApp {
  constructor() {
    this.numbers = [];
    this.generator = new RandomNumberService();
    this.statsEngine = new Statistics();
  }

  addNumber() {
    const num = this.generator.generate();
    this.numbers.push(num);
    return num;
  }

  clear() {
    this.numbers = [];
  }

  getAnalytics() {
    return this.statsEngine.calculate(this.numbers);
  }

  getAllNumbers() {
    return [...this.numbers];
  }
}

const app = new RandomApp();

const listEl = document.querySelector("#numbers_list");
const countEl = document.querySelector("#numbers_count");
const minEl = document.querySelector("#numbers_min");
const maxEl = document.querySelector("#numbers_max");
const sumEl = document.querySelector("#numbers_sum");
const timeEl = document.querySelector("#current_time");
const windowEl = document.querySelector("#window_size");
const addBtn = document.querySelector("#add_number");
const clearBtn = document.querySelector("#clear_number");

const updateUI = () => {
  const stats = app.getAnalytics();

  listEl.textContent = app.getAllNumbers().join(", ") || "Wait...";
  countEl.textContent = stats.count || 0;
  minEl.textContent = stats.min || 0;
  maxEl.textContent = stats.max || 0;
  sumEl.textContent = stats.sum || 0;
};

addBtn.addEventListener("click", () => {
  app.addNumber();
  updateUI();
});

clearBtn.addEventListener("click", () => {
  app.clear();
  updateUI();
});

function updateClock() {
  const daysOfWeek = [
    "неділя",
    "понеділок",
    "вівторок",
    "середа",
    "четвер",
    "п'ятниця",
    "субота",
  ];
  const date = new Date();

  const timeString = date.toLocaleTimeString("uk-UA");
  const dateString = date.toLocaleDateString("uk-UA");
  const weekDay = daysOfWeek[date.getDay()];

  timeEl.textContent = `${dateString} ${weekDay} ${timeString}`;
}
setInterval(updateClock, 1000);
updateClock();

const updateWindowSize = () => {
  windowEl.textContent = `${window.innerWidth}px x ${window.innerHeight}px`;
};

window.addEventListener("resize", updateWindowSize);

updateWindowSize();
