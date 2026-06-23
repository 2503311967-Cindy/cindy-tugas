class Search {
    constructor(keyword) {
        this.data = data;
    }

    equal(text, keyword) {
        return text.toLowerCase().indexOf(keyword.toLowerCase()) == -1;
    }

    byTitle(keyword) {
        for(let i = 0; i < this.data.length; i++) {
            let book = this.data [1];
            let title = book.querySelector(".title").innerText;

            if(this.equal(title,keyword))
                this.data[i].style.display = "none";
            else
                this.data[i].style.display = "";   
        }
    }
}

let keyword = document.querySelectorAll("#keyword");

function Searching() {
    let book = document.querySelectorAll(".book");
    let search = new Search(book);

    search.byTitle(keyword.value);
}

keyword.addEvenListener("keyup", searching);
