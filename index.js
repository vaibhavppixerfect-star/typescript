"use strict";
function createAnime(a) {
    return ({
        title: a.title,
        genre: a.genre,
        ep: a.ep,
        imdb: a.imdb,
        studio: a.studio
    });
}
// console.log(createAnime({
//     title: "Naruto",
//     genre: ["Action", "Adventure"],
//     ep: 220,
//     imdb: 8.3
// }))
// console.log(createAnime({
//     title: "One Piece",
//     genre: ["Action", "Adventure"],
//     ep: 1000
// }))
// const animeObj : anime = {
//     title: "bleach",
//     genre: ["Action", "supernatural"],
//     ep: 920,
// }
// console.log(createAnime(animeObj))
const animeObj = {
    title: "bleach",
    genre: ["Action", "supernatural"],
    studio: "Toei Animation",
    ep: 920,
    imdb: 7.9
};
console.log(createAnime(animeObj));
