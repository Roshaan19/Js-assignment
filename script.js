// Problem 1: Check if a Number is Positive, Negative, or Zero

{
    let number = Number(prompt("Enter a number:"));

    if (number > 0) {
        console.log("Positive Number");
    } else if (number < 0) {
        console.log("Negative Number");
    } else {
        console.log("Zero");
    }
}


// Problem 2: Determine the Larger of Two Numbers

{
    let num1 = Number(prompt("Enter the first number:"));
    let num2 = Number(prompt("Enter the second number:"));

    if (num1 > num2) {
        console.log(num1 + " is larger.");
    } else if (num2 > num1) {
        console.log(num2 + " is larger.");
    } else {
        console.log("Both numbers are equal.");
    }
}


// Problem 3: Even or Odd

{
    let number = Number(prompt("Enter a number:"));

    if (number % 2 === 0) {
        console.log("Even Number");
    } else {
        console.log("Odd Number");
    }
}


// Problem 4: Age Group Identifier

{
    let age = Number(prompt("Enter your age:"));

    if (age < 13) {
        console.log("Child");
    } else if (age >= 13 && age <= 19) {
        console.log("Teenager");
    } else if (age >= 20 && age <= 59) {
        console.log("Adult");
    } else {
        console.log("Senior Citizen");
    }
}


// Problem 5: Employee Bonus Calculator

{
    let salary = Number(prompt("Enter your salary:"));
    let bonus;

    if (salary < 50000) {
        bonus = salary * 0.20;
    } else if (salary <= 100000) {
        bonus = salary * 0.10;
    } else {
        bonus = 0;
    }

    console.log("Your bonus is: $" + bonus.toFixed(2));
}

// Problem 6: Nested Condition for Discount

{
    let customerType = prompt("Enter customer type (member/non-member):").toLowerCase();
    let purchase = Number(prompt("Enter purchase amount:"));

    let discount = 0;

    if (customerType === "member") {
        if (purchase < 100) {
            discount = purchase * 0.05;
        } else if (purchase <= 500) {
            discount = purchase * 0.10;
        } else {
            discount = purchase * 0.20;
        }
    } else if (customerType === "non-member") {
        if (purchase < 500) {
            discount = purchase * 0.02;
        } else {
            discount = purchase * 0.05;
        }
    } else {
        console.log("Invalid Customer Type");
    }

    console.log("Discount: $" + discount.toFixed(2));
    console.log("Final Price: $" + (purchase - discount).toFixed(2));
}


// Problem 7: Display Discount Amount and Final Price

{
    let customerType = prompt("Enter customer type (member/non-member):").toLowerCase();
    let purchase = Number(prompt("Enter purchase amount:"));

    let discount = 0;

    if (customerType === "member") {
        if (purchase < 100) {
            discount = purchase * 0.05;
        } else if (purchase <= 500) {
            discount = purchase * 0.10;
        } else {
            discount = purchase * 0.20;
        }
    } else if (customerType === "non-member") {
        if (purchase < 500) {
            discount = purchase * 0.02;
        } else {
            discount = purchase * 0.05;
        }
    } else {
        console.log("Invalid Customer Type");
    }

    let finalPrice = purchase - discount;

    console.log("Discount Amount: $" + discount.toFixed(2));
    console.log("Final Price: $" + finalPrice.toFixed(2));
}


// Problem 8: Rock, Paper, Scissors Game

{
    let userChoice = prompt("Enter rock, paper, or scissors:").toLowerCase();

    let choices = ["rock", "paper", "scissors"];
    let computerChoice = choices[Math.floor(Math.random() * 3)];

    if (
        userChoice !== "rock" &&
        userChoice !== "paper" &&
        userChoice !== "scissors"
    ) {
        console.log("Invalid Choice");
    } else {

        let result;

        if (userChoice === computerChoice) {
            result = "Draw!";
        } else if (
            (userChoice === "rock" && computerChoice === "scissors") ||
            (userChoice === "paper" && computerChoice === "rock") ||
            (userChoice === "scissors" && computerChoice === "paper")
        ) {
            result = "You Win!";
        } else {
            result = "Computer Wins!";
        }

        console.log("You chose: " + userChoice);
        console.log("Computer chose: " + computerChoice);
        console.log("Result: " + result);
    }
}


// Problem 9: Traffic Signal Action (Nested Ternary)

{
    let signal = prompt("Enter traffic signal color:").toLowerCase();

    let action =
        signal === "red" ? "Stop" :
        signal === "yellow" ? "Get Ready" :
        signal === "green" ? "Go" :
        "Invalid Signal";

    console.log(action);
}


// Problem 10: Find the Largest of Three Numbers (Nested Ternary)

{
    let num1 = Number(prompt("Enter first number:"));
    let num2 = Number(prompt("Enter second number:"));
    let num3 = Number(prompt("Enter third number:"));

    let largest =
        (num1 >= num2 && num1 >= num3) ? num1 :
        (num2 >= num1 && num2 >= num3) ? num2 :
        num3;

    console.log("Largest Number is: " + largest);
}

// Problem 11: Check Leap Year

{
    let year = Number(prompt("Enter a year:"));

    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        console.log(year + " is a Leap Year.");
    } else {
        console.log(year + " is Not a Leap Year.");
    }
}


// Problem 12: Validate User Input

{
    let input = prompt("Enter a number:");
    let number = Number(input);

    if (isNaN(number)) {
        console.log("Invalid Input");
    } else if (number > 0) {
        console.log("Positive Number");
    } else if (number < 0) {
        console.log("Negative Number");
    } else {
        console.log("Zero");
    }
}


// Problem 13: Password Validation

{
    let password = prompt("Enter your password:");

    if (password.length < 6) {
        console.log("Weak Password");
    } else if (password.length <= 10) {
        console.log("Moderate Password");
    } else {
        console.log("Strong Password");
    }
}

// Problem 14: Determine a Number Type

{
    let number = Number(prompt("Enter a number:"));

    if (number % 2 === 0 && number % 3 === 0) {
        console.log("Divisible by both");
    } else if (number % 2 === 0) {
        console.log("Divisible by 2");
    } else if (number % 3 === 0) {
        console.log("Divisible by 3");
    } else {
        console.log("Not divisible by 2 or 3");
    }
}


// Problem 15: Student Performance Evaluation

{
    let attendance = Number(prompt("Enter attendance percentage:"));
    let marks = Number(prompt("Enter marks:"));

    if (attendance < 75 && marks < 40) {
        console.log("Fail due to both");
    } else if (attendance < 75) {
        console.log("Poor Attendance");
    } else if (marks < 40) {
        console.log("Fail");
    } else {
        console.log("Pass");
    }
}