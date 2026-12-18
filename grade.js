// The file prints the score and grade it belongs, if the guest passed the exam or no.
const score = 61
let grade
let message

if (score >=91 ) {grade = "A"} else if (score >= 81) {grade = "B"} else if (score >= 71) {grade = "C"} else if (score >= 61) {grade = "D"} else if (score >= 51) {grade = "E"} else {grade = "FX"}
const result = score >= 51 ? "Passed" : "Not Passed"
switch (grade) {case "A": message = "Genius! Are you even human?"; break; case "B": message = "Not Superhero, but still proud of you!"; break; case "C": message = "Solid. Not a winner, but not lost either"; break; case "D": message = "You did it, but your notes are crying"; break; case "E": message = "Barely Survived! better sleep less."; break; case "FX": message = "Loser! The exam says see you again"; break; default: message = "Unknown grade"}

console.log(`Score: ${score}`)
console.log(`Grade: ${grade}`)
console.log(`Status: ${result}`)
console.log(`Message you deserved: ${message}`)
