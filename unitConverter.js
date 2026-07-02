let myConversions = []
let myOldConversions = []
const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
const convertBtn = document.getElementById("convert-btn")
const conversionsFromLocalStorage = JSON.parse(localStorage.getItem("myConversions"))
const deleteBtnEl = document.getElementById("delete-btn")

if (conversionsFromLocalStorage) {
    myConversions = conversionsFromLocalStorage
    render(myConversions)
}

convertBtn.addEventListener("click", function() {
    if (inputEl.value === "") {
        return
    } else if (/^[A-Za-z]+$/.test(inputEl.value) && inputEl.value === "0") {
        return
    }   else {
        localStorage.clear()
        myConversions = [""]
        render(myConversions)
        const displayInput = inputEl.value
        lengthValue = displayInput + " meter = " + (inputEl.value * 3.281).toFixed(3) + " feet | " + displayInput + " feet = " + (inputEl.value / 0.264).toFixed(3) + " meter "
        volumeValue = displayInput + " liter = " + (inputEl.value / 3.785).toFixed(3) + " gallons | " + displayInput + " gallons = " + (inputEl.value * 3.785).toFixed(3) + " liter "
        massValue = displayInput + " kilos = " + (inputEl.value * 2.205).toFixed(3) + " pounds | " + displayInput + " pounds = " + (inputEl.value / 2.205).toFixed(3) + " kilos "
        conversions = `<li><h4>Length (Meter/Feet)</h4>${lengthValue}</li><li><h4>Volume (Liters/Gallons)</h4>${volumeValue}</li><li><h4>Mass (Kilograms/Pounds)</h4>${massValue}</li>`
        myConversions.push(conversions)
        render(myConversions)
        inputEl.value = ""
        localStorage.setItem("myConversions", JSON.stringify(myConversions))
    }
})

deleteBtnEl.addEventListener("click", function() {
    localStorage.clear()
    myConversions = [""]
    myConversions.push(`<li><h4>Length (Meter/Feet)</h4></li><li><h4>Volume (Liters/Gallons)</h4></li><li><h4>Mass (Kilograms/Pounds)</h4></li>`)
    render(myConversions)
})

function render(unit) {
    let listConversions = ""
    for (let i = 0; i < unit.length; i++) {
        listConversions += `${unit[i]}`
        ulEl.innerHTML = listConversions
        console.log(listConversions)
    }
}