let countries = ["Pakistan", "India", "China", "Japan", "United States", "Canada", "United Kingdom", "Germany", "France", "Italy", "Spain", "Australia", "New Zealand", "Russia", "Brazil", "Argentina", "Mexico", "Saudi Arabia", "United Arab Emirates", "Turkey", "Iran", "Afghanistan", "Bangladesh", "Sri Lanka", "Nepal", "Thailand", "Malaysia", "Indonesia", "Philippines", "South Korea", "North Korea", "Egypt", "South Africa", "Nigeria", "Kenya", "Morocco", "Greece", "Netherlands", "Belgium", "Switzerland", "Sweden", "Norway", "Denmark", "Finland", "Poland", "Ukraine", "Portugal", "Chile", "Colombia", "Peru"

];
let container = document.querySelector(".container");
let selectBtn =
    container.querySelector(".select-option");
let dropdDownList = container.querySelector(".list-search-container");
let searchInput = container.querySelector("#search");
let lists = dropdDownList.querySelector(".list");

selectBtn.addEventListener('click', () => {
    container.classList.toggle("active");
})
function addCountry() {
    lists.innerHTML = "";
    countries.forEach((country) => {
      let  listItem = '<li>' + country + '</li>';
        lists.insertAdjacentHTML("beforeend", listItem);
    })
    addClickEventToLi();
}
addCountry();

function addClickEventToLi(){
lists.querySelectorAll("li").forEach(listItem => {
    listItem.addEventListener("click", () => {
        updateSelectCountry(listItem);
    })
})
    }

function updateSelectCountry(listItem) {
    searchInput.value = "  ";
    selectBtn.firstElementChild.innerHTML = listItem.innerHTML;
    container.classList.remove("active");
    addCountry();
}
searchInput.addEventListener("keyup",()=>{
let searchInpVal= searchInput.value.tolowercase();
let filteredCountries = countries.filter(country=>{
    return country.toLocaleLowerCase().startsWith(searchInpVal);
}).map(country=>{
    return '<li>' + country + '</li>';
}).join();
lists.innerHTML = filteredCountries;
addClickEventToLi();
})

// let countries = ["Pakistan","India","China","Japan","United States","Canada","United Kingdom","Germany","France","Italy","Spain","Australia","New Zealand","Russia","Brazil","Argentina","Mexico","Saudi Arabia","United Arab Emirates","Turkey","Iran","Afghanistan","Bangladesh","Sri Lanka","Nepal","Thailand","Malaysia","Indonesia","Philippines","South Korea","North Korea","Egypt","South Africa","Nigeria","Kenya","Morocco","Greece","Netherlands","Belgium","Switzerland","Sweden","Norway","Denmark","Finland","Poland","Ukraine","Portugal","Chile","Colombia","Peru"];

// let container = document.querySelector(".container");
// let selectBtn = container.querySelector(".select-option");
// let dropdDownList = container.querySelector(".list-search-container");
// let searchInput = container.querySelector("#search");
// let lists = dropdDownList.querySelector(".list");

// selectBtn.addEventListener("click", () => {
//     container.classList.toggle("active");
// });

// function addCountry() {
//     lists.innerHTML = "";
//     countries.forEach((country) => {
//         let listItem = "<li>" + country + "</li>";
//         lists.insertAdjacentHTML("beforeend", listItem);
//     });
//     addClickEventToLi();
// }
// addCountry();

// function addClickEventToLi() {
//     lists.querySelectorAll("li").forEach(listItem => {
//         listItem.addEventListener("click", () => {
//             updateSelectCountry(listItem);
//         });
//     });
// }

// function updateSelectCountry(listItem) {
//     searchInput.value = "";
//     selectBtn.firstElementChild.innerHTML = listItem.innerHTML;
//     container.classList.remove("active");
//     addCountry();
// }

// searchInput.addEventListener("keyup", () => {
//     let searchInpVal = searchInput.value.toLowerCase();

//     let filteredCountries = countries
//         .filter(country => country.toLowerCase().startsWith(searchInpVal))
//         .map(country => "<li>" + country + "</li>")
//         .join("");

//     lists.innerHTML = filteredCountries;
//     addClickEventToLi();
// });
