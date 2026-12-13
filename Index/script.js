document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".flexbox-item");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
			},{threshold: 0.15}
        );
        items.forEach((item) => observer.observe(item));
    } else {
        items.forEach((item) => item.classList.add("visible"));
    }
});