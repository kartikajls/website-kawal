export function Gallery() {
    return `
        <section class="gallery">
            <h1>Our Wedding Gallery</h1>
            <h2>Capturing love, preserving memories</h2>

            <div class="mid-lines"></div>

            <div class="g-gallery">
                <button class="gallery-btn prev" id="prev">&#10094;</button>

                <div class="gallery-container" id="gallery-container"></div>

                <button class="gallery-btn next" id="next">&#10095;</button>
            </div>
        </section>
    `;
}