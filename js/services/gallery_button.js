const photos = [
    "/assets/src/gallery/01.jpg",
    "/assets/src/gallery/02.jpg",
    "/assets/src/gallery/03.jpg",
    "/assets/src/gallery/04.jpg",
    "/assets/src/gallery/05.jpeg",
];

const gallery = document.querySelector("#gallery-container");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");

let currentIndex = 0;

// Buat semua item gambar
photos.forEach((photo, index) => {
    const item = document.createElement("div");

    item.classList.add("gallery-item");

    item.innerHTML = `
        <img src="${photo}" alt="Wedding Event">
    `;

    item.dataset.index = index;

    gallery.appendChild(item);
});

const items = document.querySelectorAll(".gallery-item");

// Atur posisi gambar
function updateGallery() {
    items.forEach((item, index) => {
        item.className = "gallery-item";

        // Kiri
        if (
            index ===
            (currentIndex - 1 + photos.length) % photos.length
        ) {
            item.classList.add("left");
        }

        // Tengah
        if (index === currentIndex) {
            item.classList.add("center");
        }

        // Kanan
        if (
            index ===
            (currentIndex + 1) % photos.length
        ) {
            item.classList.add("right");
        }

        // Gambar lainnya
        else {
            item.classList.add("hidden");
        }
    });
}

// Tombol next
next.addEventListener("click", () => {
    currentIndex =
        (currentIndex + 1) % photos.length;

    updateGallery();
});

// Tombol previous
prev.addEventListener("click", () => {
    currentIndex =
        (currentIndex - 1 + photos.length) % photos.length;

    updateGallery();
});

// Jalankan pertama kali
updateGallery();