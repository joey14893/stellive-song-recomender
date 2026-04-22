
import './SongCard.js';

const songs = [
    // Kanna
    { title: "KING", artist: "Airi Kanna", link: "https://www.youtube.com/watch?v=s9aIV_n_a-8", member: "kanna" },
    { title: "Phony", artist: "Airi Kanna", link: "https://www.youtube.com/watch?v=Lq4G2x_bS_g", member: "kanna" },
    { title: "Goodbye Sengen", artist: "Airi Kanna", link: "https://www.youtube.com/watch?v=hN2yok-l9cI", member: "kanna" },
    { title: "Backlight (역광)", artist: "Airi Kanna", link: "https://www.youtube.com/watch?v=A2kS8_T7D6I", member: "kanna" },

    // Lize
    { title: "Vampire", artist: "Aya Lize", link: "https://www.youtube.com/watch?v=1sAYEppD1eA", member: "lize" },
    { title: "Odo", artist: "Aya Lize", link: "https://www.youtube.com/watch?v=6-zY-3I4JRA", member: "lize" },
    { title: "Usseewa", artist: "Aya Lize", link: "https://www.youtube.com/watch?v=Jz_g-N-C_wA", member: "lize" },

    // Uni
    { title: "Gira Gira", artist: "Araha Uni", link: "https://www.youtube.com/watch?v=mP3s3lTrP4M", member: "uni" },
    { title: "Darling Dance", artist: "Araha Uni", link: "https://www.youtube.com/watch?v=ZfD_a-P4FwM", member: "uni" },
    { title: "Ready Steady", artist: "Araha Uni", link: "https://www.youtube.com/watch?v=y34u6nJ2o1Q", member: "uni" },

    // Tsumugi
    { title: "ANIMA", artist: "Himekusa Tsumugi", link: "https://www.youtube.com/watch?v=VwpBU2B5sXo", member: "tsumugi" },
    { title: "Identity", artist: "Himekusa Tsumugi", link: "https://www.youtube.com/watch?v=p4orBdfiaGk", member: "tsumugi" },
    { title: "Cry Baby", artist: "Himekusa Tsumugi", link: "https://www.youtube.com/watch?v=L39eY_6n-1s", member: "tsumugi" },
    
    // Kaede
    { title: "Into The Night", artist: "Nekotsuki Kaede", link: "https://www.youtube.com/watch?v=yv-k-yK4_wA", member: "kaede" },
    { title: "Dry Flower", artist: "Nekotsuki Kaede", link: "https://www.youtube.com/watch?v=p-a-m_s-f_A", member: "kaede" },

    // Hina
    { title: "Cat Loving", artist: "Mikeneko Hina", link: "https://www.youtube.com/watch?v=o-Y_om-m_s", member: "hina" },
    { title: "Charles", artist: "Mikeneko Hina", link: "https://www.youtube.com/watch?v=a-Y_om-m_s", member: "hina" },

    // Tabi
    { title: "Hymn of Life (인생찬가)", artist: "Arahashi Tabi", link: "https://www.youtube.com/watch?v=FpG6C6C_9qU", member: "tabi" },
    { title: "Animal", artist: "Arahashi Tabi", link: "https://www.youtube.com/watch?v=W-Lz0Rz-m_s", member: "tabi" },

    // Mashiro
    { title: "Love Trial (연애재판)", artist: "Neneko Mashiro", link: "https://www.youtube.com/watch?v=Nn_W-m8p6yM", member: "mashiro" },
    { title: "Deep Sea Girl", artist: "Neneko Mashiro", link: "https://www.youtube.com/watch?v=u-Y_om-m_s", member: "mashiro" }
];

const recommendBtn = document.getElementById("recommendBtn");
const songContainer = document.getElementById("songContainer");
const filterContainer = document.querySelector(".filter-group");

let currentFilter = "all";

if (filterContainer) {
    filterContainer.addEventListener("click", (e) => {
        if (e.target.tagName === "BUTTON") {
            currentFilter = e.target.dataset.filter;
            
            // Update active button style
            const buttons = filterContainer.querySelectorAll("button");
            buttons.forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
        }
    });
}


recommendBtn.addEventListener("click", () => {
    const filteredSongs = currentFilter === "all" 
        ? songs 
        : songs.filter(song => song.member === currentFilter);

    if (filteredSongs.length === 0) {
        songContainer.innerHTML = `<p>No songs found for this member!</p>`;
        return;
    }
    
    const randomSong = filteredSongs[Math.floor(Math.random() * filteredSongs.length)];
    
    songContainer.innerHTML = ""; // Clear previous song
    const songCard = document.createElement("song-card");
    songCard.setAttribute("title", randomSong.title);
    songCard.setAttribute("artist", randomSong.artist);
    songCard.setAttribute("link", randomSong.link);
    
    songContainer.appendChild(songCard);
});
