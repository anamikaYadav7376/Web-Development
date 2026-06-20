// fetch = fetch api provide an interface for fetching (sending/ receiving) resources

// it uses Request and response object

// let promise = fetch ( url , [option] )


const URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata"

// let promise = fetch(URL)
// console.log(promise);


async function getData() {
    try {
        const response = await fetch("URL");

        const data = await response.json();

        console.log(data);

    } catch (err) {
        console.log(err);
    }
}

getData();


// fetch → await response → response.json() → use data → display using DOM.
