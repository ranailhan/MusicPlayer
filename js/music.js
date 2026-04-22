class Music {
    constructor(songTitle, singer, albumName, albumCoverURL, fileURL) {
        this.songTitle = songTitle;
        this.singer = singer;
        this.albumName = albumName;
        this.albumCoverURL = albumCoverURL;
        this.fileURL = fileURL;
    }
    getName() { return this.songTitle + " - " + this.singer }
}

const musicList = [
    new Music("Acid Rain", "Avenged Sevenfold", "Hail to the King", "avenged-sevenfold.jpg", "acid-rain.mp3"),
    new Music("Arkadaşım Eşşek", "Barış Manço", "Hal Hal", "baris-manco.jpg", "arkadasim-essek.mp3"),
    new Music("Aşk Her Şeyi Affeder mi", "Özlem Tekin", "Kime Ne", "ozlem-tekin.jpg", "ask-her-seyi-affeder-mi.mp3"),
    new Music("Long As I Can See The Light", "Creedence Clearwater Revival", "Cosmo's Factory", "creedence-clearwater-revival.jpg", "long-as-i-can-see-the-light.mp3")
];