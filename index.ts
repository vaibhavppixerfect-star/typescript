type genres = string[]
type episodes = number
type studios = 'Toei Animation' | 'Madhouse' | 'Bones' | 'Sunrise' | 'Studio Ghibli'
type imdb = number
interface anime {
    title: string,
    genre: genres,
    ep: episodes,
    imdb?: imdb,
    studio: studios
}

function createAnime(a: anime) : Omit<anime, 'studio'> {
    return ({
        title: a.title,
        genre: a.genre,
        ep: a.ep,
        imdb: a.imdb,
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

const animeObj : anime = {
    title: "bleach",
    genre: ["Action", "supernatural"],
    studio: "Toei Animation",
    ep: 920,
    imdb: 7.9
}

// console.log(createAnime(animeObj))
abstract class AnimeAbstract {
    abstract getName(): string;
    abstract setName(n: string): void;
}
class Anime extends AnimeAbstract {
    private name: string;

    constructor(n: string){
        super()
        this.name = n
    }

    getName(){
        return this.name
    }

    setName(n: string){
        this.name = n
    }
}

// const anime1 = new Anime("Naruto")
// console.log(anime1.getName())
// anime1.setName("One Piece")
// console.log(anime1.getName())

function logAnime<T>(name: T): T {
    console.log(name)
    return name
}

logAnime<string>("Naruto")
logAnime<number>(123)
logAnime<boolean>(true)

