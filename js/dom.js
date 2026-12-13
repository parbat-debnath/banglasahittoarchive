export const searchBar = document.getElementById("searchBar");
const searchBtn = document.getElementById("searchBtn");

export const container = document.getElementById("searchResults");

searchBar?.addEventListener("keydown", async (event) => {
    if(event.key === "Enter")
    {
        console.log("Enter pressed");
        console.log("Input field content:", searchBar.value);

        // TODO : searching code here

    }
});

searchBtn?.addEventListener("click", () => {
    console.log("Input field content:", searchBar?.value);

    // TODO : searching code here

});

