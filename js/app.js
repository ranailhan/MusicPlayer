const container = document.querySelector(".container");
const image = document.querySelector("#music-image");
const audio = document.querySelector("#audio");
const title = document.querySelector("#music-details .title");
const album = document.querySelector("#music-details .album");
const singer = document.querySelector("#music-details .singer");
const prev = document.querySelector("#controls #prev");
const play = document.querySelector("#controls #play");
const next = document.querySelector("#controls #next");
const duration = document.querySelector("#duration");
const currentTime = document.querySelector("#current-time");
const progressBar = document.querySelector("#progress-bar");
const volume = document.querySelector("#volume-icon");
const volumeBar = document.querySelector("#volume-bar");
const btnShowList = document.querySelector("#btn-show-list");
const btnCloseList = document.querySelector("#close-list");
const musicListContainer = document.querySelector("#music-list-container");
const songListUl = document.querySelector("#song-list");

const player = new MusicPlayer(musicList);


window.addEventListener("load", () => {
    let music = player.getMusic();
    displayMusic(music);
    progressBar.value = 0;
});

function displayMusic(music) {
    image.src = "img/" + music.albumCoverURL;
    title.innerText = music.songTitle;
    album.innerText = music.albumName;
    singer.innerText = music.singer;
    audio.src = "mp3/" + music.fileURL;
    changeActiveSong(); 

}

play.addEventListener("click", () => {
    const isMusicPlaying = container.classList.contains("playing");
    isMusicPlaying ? pauseMusic() : playMusic();
});

prev.addEventListener("click", () => {
    prevMusic();
});

next.addEventListener("click", () => {
    nextMusic();
});

const nextMusic = () => {
    player.next();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
}

const prevMusic = () => {
    player.previous();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
}

const pauseMusic = () => {
    container.classList.remove("playing");
    play.classList = "fa-solid fa-play";
    image.classList.remove("playing");
    audio.pause();
}

const playMusic = () => {
    container.classList.add("playing");
    play.classList = "fa-solid fa-pause";
    image.classList.add("playing");
    audio.play();
}
audio.addEventListener("ended", () => {
    nextMusic();
});

const calculateTime = (totalSeconds) => {
    const minute = Math.floor(totalSeconds / 60);
    const second = Math.floor(totalSeconds % 60);
    const updatedSecond = second < 10 ? `0${second}` : `${second}`;
    const sonuc = `${minute}:${updatedSecond}`;
    return sonuc;
};

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = calculateTime(audio.duration);
    progressBar.max = Math.floor(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    progressBar.value = Math.floor(audio.currentTime);
    currentTime.textContent = calculateTime(progressBar.value);
});


volume.addEventListener("click", () => {
    audio.muted = !audio.muted;

    if (audio.muted) {
        volume.classList = "fa-solid fa-volume-xmark";
        volumeBar.value = 0;
    } else {
        volume.classList = "fa-solid fa-volume-high";
        volumeBar.value = audio.volume * 100;
    }
});
volumeBar.addEventListener("input", (e) => {
    const volumeValue = e.target.value;
    audio.volume = volumeValue / 100; //çünkü audio 0 ve 1 arasında değer alıyor.

    if (audio.volume === 0) {
        volume.classList = "fa-solid fa-volume-xmark";
    } else if (audio.volume > 0 && audio.volume < 0.8) {
        // Ses %1 ile %80 arasındaysa "down" veya "low" ikonu
        volume.classList = "fa-solid fa-volume-low";
    } else {
        // Ses %80 ve üzerindeyse "high" ikonu
        volume.classList = "fa-solid fa-volume-high";
    }
});

progressBar.addEventListener("input", () => {
    currentTime.textContent = calculateTime(progressBar.value);
    audio.currentTime = progressBar.value;
});

btnShowList.addEventListener("click", () => {
    musicListContainer.classList.remove("hidden"); // display: none'u kaldır
    setTimeout(() => {
        musicListContainer.classList.add("show"); // Animasyonu başlat
    }, 10);
});

btnCloseList.addEventListener("click", () => {
    musicListContainer.classList.remove("show"); // Aşağı kaydır
    setTimeout(() => {
        musicListContainer.classList.add("hidden"); // Tamamen gizle
    }, 500); // Transition süresi kadar bekle
});

const displaySongList = (songs) => {
    songListUl.innerHTML = ""; // Önce içini boşalt
    songs.forEach((music, index) => {
        let liTag = `
            <li li-index='${index}' class="list-group-item">
                <span>${music.singer} - ${music.songTitle} </span>
            </li>
        `;
        songListUl.insertAdjacentHTML("beforeend", liTag);
    });
};

displaySongList(player.musicList);

songListUl.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    player.index = li.getAttribute("li-index");
    displayMusic(player.getMusic());
    playMusic();
    musicListContainer.classList.remove("show"); // Çalınca listeyi kapat
});

const changeActiveSong = () => {
    // Listedeki tüm şarkılardan vurguyu kaldır
    const allLi = songListUl.querySelectorAll("li");
    allLi.forEach(li => li.classList.remove("active-song"));

    // O an çalan şarkının index'ine sahip olan li'yi bul ve vurgula
    const currentLi = songListUl.querySelector(`li[li-index='${player.index}']`);
    if (currentLi) {
        currentLi.classList.add("active-song");
    }
};