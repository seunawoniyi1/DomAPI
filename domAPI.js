// console.log("working!")
function goFetch() {
    fetch("https://api.adviceslip.com/advice")
        .then(response => response.json())
        .then(advice => {
        console.log(advice);

        const theAdvice = document.getElementById("getAdvice");
        theAdvice.textContent = `“${advice.slip.advice}”`;
        
    })
    .catch(error => console.log(error));
} 

// function clickMe(){
//     console.log("clicked")
// }
