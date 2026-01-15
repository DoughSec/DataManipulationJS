/*
    PART 1: MATH
*/
// The initial numbers that must be verified.
const n1 = 10;
const n2 = 15;
const n3 = 20;
const n4 = 5;

// Check one: add up to 50
// This is a fairly simple operation using
// arithmetic operators and a comparison.
const isSum50 = (n1 + n2 + n3 + n4) == 50;

// Check two: at least two odd numbers
// Here, we use modulus to check if something is odd.
// Since % 2 is 0 if even and 1 if odd, we can use
// arithmetic to count the total number of odd numbers.
const isTwoOdd = (n1 % 2) + (n2 % 2) + (n3 % 2) + (n4 % 2) >= 2;

// Check three: no number larger than 25
// This time, we use the OR operator to check
// if ANY of the numbers is larger than 25.
const isOver25 = n1 > 25 || n2 > 25 || n3 > 25 || n4 > 25;

// Check four: all unique numbers
// This is long, and there are more efficient
// ways of handling it with other data structures
// that we will review later.
const isUnique = n1 != n2 && n1 != n3 && n1 != n4 && n2 != n3 && n2 != n4 && n3 != n4;

// Here, we put the results into a single variable 
// for convenience. Note how we negate isOver25 using
// the ! operator. We could also have tested for 
// "isUnder25" as an alternative.
const isValid = isSum50 && isTwoOdd && !isOver25 && isUnique;

// Finally, log the results.
console.log(isValid);

// Here's another example of how this COULD be done,
// but it SHOULD NOT be done this way. As programmers,
// we break things into small, manageable pieces so that
// they can be better understood, scaled, and maintained.
const dontDoThis = ((n1 + n2 + n3 + n4) == 50) &&
    ((n1 % 2) + (n2 % 2) + (n3 % 2) + (n4 % 2) >= 2) &&
    !(n1 > 25 || n2 > 25 || n3 > 25 || n4 > 25) &&
    (n1 != n2 && n1 != n3 && n1 != n4 && n2 != n3 && n2 != n4 && n3 != n4);

//check if all numbers are divisible by 5
const allDivBy5 = (n1 % 5 === 0) && (n2 % 5 === 0) && (n3 % 5 === 0) && (n4 % 5 === 0);
console.log(allDivBy5);

//check if the first number is larger than the last number
const firstLargerThanLast = n1 > n4;
console.log(firstLargerThanLast);

//subtract the first number from the second number  
const subtractFirstFromSecond = n2 - n1;
console.log(subtractFirstFromSecond);
//Multiply the result bu the third number
const multiplyByThird = subtractFirstFromSecond * n3;
console.log(multiplyByThird);
//Find the remainder of dividing the result by the fourth number
const remainderByFourth = multiplyByThird % n4;
console.log(remainderByFourth);

//Change the way that isOver25 caclulates so that we do not use the NOT operator (!)
const isOver25_v2 = n1 <= 25 && n2 <= 25 && n3 <= 25 && n4 <= 25;
console.log(isOver25_v2);


/*
    PART 2: MATH
*/

//The distance of the trip, in total, is 1500 miles
const tripDistance = 1500;
//The car's fuel efficiency is as follows:
//At 55 miles hour, you get 30 miles per gallon
const efficiency55 = 30;
//At 60 miles hour, you get 28 miles per gallon
const efficiency60 = 28;
//At 75 miles hour, you get 23 miles per gallon
const efficiency75 = 23;

//You have a fuel budget of $175
const fuelBudget = 175;
//The average cost of fuel is $3 per gallon
const fuelCostPerGallon = 3;

/*
    This will be the calculations for 55 miles per hour
*/
//How many gallons of fuel will you need for the entire trip?
const gallonsNeeded55 = tripDistance / efficiency55;
console.log(gallonsNeeded);
//will your budget be enough to cover the fuel expenses?
const totalFuelCost55 = gallonsNeeded55 * fuelCostPerGallon;
const isBudgetEnough55 = totalFuelCost55 <= fuelBudget;
console.log(isBudgetEnough55);
//How long will your trip take in hours?
const tripTimeHours55 = tripDistance / 55;

/*
    This will be the calculations for 60 miles per hour
*/
//How many gallons of fuel will you need for the entire trip?
const gallonsNeeded60 = tripDistance / efficiency60;
console.log(gallonsNeeded60);
//will your budget be enough to cover the fuel expenses?
const totalFuelCost60 = gallonsNeeded60 * fuelCostPerGallon;
const isBudgetEnough60 = totalFuelCost60 <= fuelBudget;
console.log(isBudgetEnough60);
//How long will your trip take in hours?
const tripTimeHours60 = tripDistance / 60;

/*
    This will be the calculations for 75 miles per hour
*/
//How many gallons of fuel will you need for the entire trip?
const gallonsNeeded75 = tripDistance / efficiency75;
console.log(gallonsNeeded75);
//will your budget be enough to cover the fuel expenses?
const totalFuelCost75 = gallonsNeeded * fuelCostPerGallon;
const isBudgetEnough75 = totalFuelCost75 <= fuelBudget;
console.log(isBudgetEnough75);
//How long will your trip take in hours?
const tripTimeHours75 = tripDistance / 75;



