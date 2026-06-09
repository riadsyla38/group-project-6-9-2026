const searchBar = document.getElementById("searchBar");
const cards = document.querySelectorAll(".destinationCard");

searchBar.addEventListener("input", () => {

    const value = searchBar.value.toLowerCase();

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if(text.includes(value)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});