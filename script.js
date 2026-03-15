console.log("Hello World!");
// 1. Create an array called favoriteFoods with at least 6 foods you love.
let favoriteFoods = ["Eggs", "Chicken Wings", "Tacos", "Sushi", "Any Peruvian Dish", "Pepperoni Pizza"];


// 2. Loop through the list and print: "One of my favorite foods is ______."
for (let food of favoriteFoods) {
    console.log("One of my favorite foods is " + food + ".");
}



// 3. Print out the rating for each food with a ranking like:
// "My #1 favorite food is Ramen" (copy/paste for all items)
// "My #2 favorite food is Sushi"
// ...etc.
for (let i = 0; i < favoriteFoods.length; i++) {
    console.log("My #" + (i+1) + " favorite food is " + favoriteFoods[i]);
}




// 4a. Create a function printFoodRecommendation(foodName) that prints out the following for the foodName provided
    // "Have you ever tried ____?"
    // "I always recommend ____ to friends."
    // "Trust me — ____ is delicious."
function printFoodRecommendation(foodName) {
    console.log("Have you ever tried " + foodName + "?");
    console.log("I always recommend " + foodName + " to friends.");
    console.log("Trust me — " + foodName + " is delicious.");
}



// 4b. Call the function at least 3 times
printFoodRecommendation("Chicken Wings");
printFoodRecommendation("Any Peruvian Dish");
printFoodRecommendation("Sushi");


