// ---- 1 ----
const bankAccount = {
    ownerName: "Іван",
    accountNumber: "123456789",
    balance: 1000,

    deposit: function(amount) {
        this.balance += amount;
        alert(`Рахунок поповнено на ${amount} грн. Баланс: ${this.balance} грн`);
    },

    withdraw: function(amount) {
        if (amount > this.balance) {
            alert("Недостатньо коштів!");
        } else {
            this.balance -= amount;
            alert(`Знято ${amount} грн. Баланс: ${this.balance} грн`);
        }
    }
};

let action = confirm("Натисніть OK щоб ПОПОВНИТИ рахунок, або Скасувати щоб ЗНЯТИ гроші");

let amount = Number(prompt("Введіть суму:"));

if (action) {
    bankAccount.deposit(amount);
} else {
    bankAccount.withdraw(amount);
}


// ---- 2 ----
const weather = {
    temperature: Number(prompt("Введіть температуру (°C):")),
    humidity: 60,
    windSpeed: 10,

    isCold: function() {
        return this.temperature < 0;
    }
};

if (weather.isCold()) {
    alert("Температура нижче 0 градусів Цельсія");
} else {
    alert("Температура вище або рівна 0 градусів Цельсія");
}


// ---- 3 ----
const user = {
    name: "Admin",
    email: "admin@gmail.com",
    password: "12345",

    login: function() {
        let inputEmail = prompt("Введіть email:");
        let inputPassword = prompt("Введіть пароль:");

        if (inputEmail === this.email && inputPassword === this.password) {
            alert("Вхід успішний!");
        } else {
            alert("Невірний email або пароль!");
        }
    }
};

user.login();


// ---- 4 ----
const movie = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010,
    rating: 8.8,

    isHighRated: function() {
        return this.rating > 8;
    }
};
 
console.log("Назва:", movie.title);
console.log("Режисер:", movie.director);
console.log("Рік:", movie.year);
console.log("Рейтинг:", movie.rating);

if (movie.isHighRated()) {
    console.log("Фільм має високий рейтинг");
} else {
    console.log("Фільм має середній або низький рейтинг");
}