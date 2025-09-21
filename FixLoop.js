// Explanation:

// var has function scope → by the time timeout runs, i=5.

// let has block scope → each iteration gets its own i.

for (var i = 0; i < 5; i++) {
    setTimeout(function () { console.log("var variable.....", i) }, 10);
}
// =======================================
for (let i = 0; i < 5; i++) {
    setTimeout(function () { console.log("let variable.....", i) }, 10);
}