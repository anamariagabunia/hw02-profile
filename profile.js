// // profile.js - Short mini profile card script
const firstName = "Ana-Maria";
const homeTown = "Tbilisi";
let yearsOnEarth = "24";
let sessionsDone = 2;
const likesCoffe = true;
const dreamDestination = "Tenerife";
// Update a `let` variable later by adding 1 completed session
sessionsDone = sessionsDone + 1;
// Build and print the profile card using backticks and ${} slots
console.log( ` === MINI PROFILE CARD === 
who = ${firstName} from ${homeTown}
years on earth = ${yearsOnEarth} (built for big waves and late-night code)
completed sessions = ${sessionsDone}
coffee mode = ${likesCoffe}
Next sun spot on mind = ${dreamDestination}`);

// Print data types for three variables
console.log(typeof firstName);
console.log(typeof sessionsDone);
console.log(typeof likesCoffe);