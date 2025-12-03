let currentValue = 50;
let zeroCounter = 0;
let arr = document.querySelector("body > pre:nth-child(1)").textContent.split('\n')

arr.forEach(e => (
(
    (e[0] == 'L' ?
        (
            (
                currentValue - (+e.substring(1)) < 0 ?
                (currentValue = (100 + (currentValue - (e.substring(1)))) % 100)
                :
                (currentValue = (currentValue - (+e.substring(1))) % 100)
            )
        )
 : (currentValue = (currentValue + +e.substring(1)) % 100)) ,
 (currentValue === 0 && zeroCounter++)
)))

console.log(zeroCounter)