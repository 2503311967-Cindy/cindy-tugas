class Search {
    constructor(data) {
        this.dsta = data;
}

equal(text, keyword) {
    return text.toLowerCase().indexOf(keyword.toLowerCase()) == -1;
}

byTitle(keyword) {
    for(let i = 0; i < this.data.length; i++) {
        letbook = this.data[i];
        let title = book.querySelector(">title").innerText;

        if(this.equal(title,keyword))
            this.data[i].style.display = "none";
        else
            this.data[i].style.display = "";
        }
    }
}

let keyword = document.querySelector("#keyword");

function searching() {
    let book = document.querySelectorAll(".book");
    let Search = new Search(books);

    search.byTitle(keyword.value);
}

keyword.addEventListener("keyup", searching);