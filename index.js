// Chapter 2
var username;
var myName = "Abdul Sami";

var message;
message = "Hello World";
alert(message);

var studentName = "Abdul Sami";
var studentAge = "18 years old";
var studentCourse = "Full-Stack Web Development";
alert(studentName);
alert(studentAge);
alert(studentCourse);

var pizza = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(pizza);

var email = "abdulsami22@gmail.com";
alert("My email address is " + email);

var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);

document.write("Yah! I can write HTML content through JavaScript<br>");

var symbolStr = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(symbolStr);
document.write(symbolStr);

// Chapter 3
var age = 18;
alert("I am " + age + " years old");

var visits = 14;
alert("You have visited this site " + visits + " times");

var birthYear = 2008;
document.write("My birth year is " + birthYear + "<br>");
document.write(
  "Data type of my declared variable is " + typeof birthYear + "<br>",
);

var visitorName = "Abdul Sami";
var productTitle = "Hoodie";
var quantity = 2;
document.write(
  visitorName +
    " ordered " +
    quantity +
    " " +
    productTitle +
    "(s) on Malir Style Store<br><br>",
);

// Chapter 4
var firstVar, secondVar, thirdVar;

var myName;
var $price;
var _user_age;
var user1;
var camelCaseName;

document.write("<h1>Rules for naming JS variables</h1>");
document.write(
  "<p>Variable names can only contain , numbers, $ and _ . For example : $my_1stVariable</p>",
);
document.write(
  "<p>Variable must begin with a letter, $ or _ . For example : $name, _name or name</p>",
);
document.write("<p>Variable names are case sensitive</p>");
document.write("<p>Variable names should not be JS keywords</p>");

// Chapter 5
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");

document.write("Difference: " + (num1 - num2) + "<br>");
document.write("Product: " + num1 * num2 + "<br>");
document.write("Quotient: " + num1 / num2 + "<br>");
document.write("Remainder: " + (num1 % num2) + "<br><br>");

var myNum;
document.write("Value after variable declaration is: " + myNum + "<br>");
myNum = 5;
document.write("Initial value: " + myNum + "<br>");
myNum++;
document.write("Value after increment is: " + myNum + "<br>");
myNum = myNum + 7;
document.write("Value after addition is: " + myNum + "<br>");
myNum--;
document.write("Value after decrement is: " + myNum + "<br>");
var remainder = myNum % 3;
document.write("The remainder is : " + remainder + "<br><br>");

var ticketPrice = 600;
var totalTickets = 5;
var totalCost = ticketPrice * totalTickets;
document.write(
  "Total cost to buy " +
    totalTickets +
    " tickets to a movie is " +
    totalCost +
    "PKR<br><br>",
);

var tableNum = 4;
document.write("<h3>Table of " + tableNum + "</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(tableNum + "x" + i + "=" + tableNum * i + "<br>");
}
document.write("<br>");

var celsius = 25;
var fahrenheitFromC = (celsius * 9) / 5 + 32;
document.write(celsius + "°C is " + fahrenheitFromC + "°F<br>");

var fahrenheit = 70;
var celsiusFromF = ((fahrenheit - 32) * 5) / 9;
document.write(fahrenheit + "°F is " + celsiusFromF + "°C<br><br>");

var priceItem1 = 650;
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shippingCharges = 100;
var cartTotal = priceItem1 * qtyItem1 + priceItem2 * qtyItem2 + shippingCharges;

document.write("<h2>Shopping Cart</h2>");
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + qtyItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + qtyItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + cartTotal + "<br><br>");

var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks) * 100;

document.write("<h2>Marks Sheet</h2>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");

var totalPKR = 10 * 104.8 + 25 * 28;
document.write("<h2>Currency in PKR</h2>");
document.write("Total Currency in PKR: " + totalPKR + "<br><br>");

var calcNum = 10;
var seqResult = ((calcNum + 5) * 10) / 2;
document.write("Sequence result: " + seqResult + "<br><br>");

var currentYear = 2026;
var birthYear = 2008;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("<h2>Age Calculator</h2>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write(
  "They are either " + age2 + " or " + age1 + " years old<br><br>",
);

var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("<h2>The Geometrizer</h2>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");

var snack = "chocolate chip";
var currentAge = 20;
var maxAge = 65;
var perDay = 3;
var totalSnackNeeded = (maxAge - currentAge) * 365 * perDay;
document.write("<h2>The Lifetime Supply Calculator</h2>");
document.write("Favourite Snack: " + snack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write(
  "You will need " +
    totalSnackNeeded +
    " " +
    snack +
    " to last you until the ripe old age of " +
    maxAge +
    "<br>",
);