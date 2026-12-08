const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".faq-icon");

    question.addEventListener("click", () => {

        // Tutup FAQ lainnya
        faqItems.forEach((otherItem) => {
            if (otherItem !== item) {
                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                const otherIcon =
                    otherItem.querySelector(".faq-icon");

                otherItem.classList.remove("active");
                otherAnswer.style.maxHeight = null;
                otherIcon.textContent = "+";
            }
        });

        // Buka / tutup FAQ yang diklik
        if (item.classList.contains("active")) {

            item.classList.remove("active");
            answer.style.maxHeight = null;
            icon.textContent = "+";

        } else {

            item.classList.add("active");
            answer.style.maxHeight =
                answer.scrollHeight + "px";

            icon.textContent = "−";
        }
    });
});