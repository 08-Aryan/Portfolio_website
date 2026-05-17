// script.js

function addRecommendation() {

    // Get textarea value
    let recommendation = document.getElementById("new_recommendation");

    // Check if textarea is not empty
    if(recommendation.value.trim() !== ""){

        // Create new recommendation card
        let element = document.createElement("div");
        element.classList.add("recommendation");

        // Add recommendation text
        element.innerHTML =
        "<span>&#8220;</span> " +
        recommendation.value +
        " <span>&#8221;</span>";

        // Append to recommendation section
        document.getElementById("all_recommendations").appendChild(element);

        // Show popup
        showPopup(true);

        // Clear textarea
        recommendation.value = "";
    }
}

// Function to show/hide popup
function showPopup(show){

    const popup = document.getElementById("popup");

    if(show){
        popup.style.visibility = "visible";
        popup.style.opacity = "1";
    }
    else{
        popup.style.visibility = "hidden";
        popup.style.opacity = "0";
    }
}