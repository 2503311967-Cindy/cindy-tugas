import React, {Fragment} from "react";

class Catalog extends React.Component {
    constructor() {
        super();
            this.books = [
                ["buku11.jpg", "Menguasai Pemrograman Berorientasi Objek", "Ade Rahmat Iskandar", "Informatika", 2020],
                ["buku21.jpg", "Dasaar-Dasar Pemrograman Dengan .NET", "Ade Rahmat Iskandar", "Informatika", 2019],
                ["buku31.jpg", "Metologi Pengembnagan Sistem Informasi", "Samiaji Sarosa", "Indeks", 2017],
                ["buku41.jng", "Struktur Data", "Rosa A.S", "Modula", 2018],
                ["buku51.jpg", "Dasar Pemrograman Phyton 3", "Abdul Khadir", "Andi Publisher", 2018],
                ["buku61.jpeg", "Sistem Basis Data Sql", "Dididk Setiyadi", "Mitra Wacana Media", 2020],
                ["buku71.jpg", "Perancangan Basis Data Teori", "Suhartini", "Deepublish", 2020],
                ["buku88.jpg", "Teori dan Praktek Sistem Oprasi", "Zaid Romegar Mair", "Depublish", 2018]
            ];
        }

        render() {
            let bookList = [];

            for(let i = 0; i < this.books.length; i++) {
                let book = thid.book[i];

                bookList.push(
                    <div className="col-sm-6 col-lg-4 mb-4 book">
                        <div className="card text-center">
                            <div className="card-body">
                                <img
                                src={'img/${book[0]}'}
                                width="150px" height="200px"
                                style={{ marginBotoom: "10px" }}
                                />
                                <h5 className="card-title title">{book[1]}</h5>
                                <p className="card-text author">{book[2]}</p>
                                <p className="card-text text text-uted publisher">
                                    {book[3]} <small className="year">{book[4]}</small>
                                </p>
                            </div>
                        </div>
                    </div>
                );    
                
            }

            return (
                <Fragment>
                    {bookList}
                </Fragment>
            )
        }
    }

export default Catalog;