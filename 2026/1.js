const repetatives = new Map();
const allValues = document.querySelector("body > pre").textContent.split("\n");

allValues.map(e=>
    {
        repetatives.get(e) ? repetatives.set(e, repetatives.get(e) + 1) : repetatives.set(e, 1)
    }
);
const repetativesFinal = [...repetatives.entries()].sort((a, b) => a[1] - b[1]);

console.log("most often: " + repetativesFinal[repetativesFinal.length - 1][0] * repetativesFinal[repetativesFinal.length - 2][0] * repetativesFinal[repetativesFinal.length - 3][0]);
console.log("less often: " + repetativesFinal[0][0] * repetativesFinal[1][0] * repetativesFinal[3][0])