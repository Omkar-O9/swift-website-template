/* Swift Technoplast Ice Box Landing Page */

const navbar = document.getElementById("navbar");
const progress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progress.style.width = ((scrollTop / scrollHeight) * 100) + "%";
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
});

const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(element => revealObserver.observe(element));

document.querySelectorAll(".faq-item").forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        document.querySelectorAll(".faq-item").forEach(other => {
            if (other !== item) other.classList.remove("active");
        });

        item.classList.toggle("active");
    });
});

/* Front-end form demo.
   Replace the endpoint with your Pabbly webhook / CRM endpoint. */
const leadForm = document.getElementById("leadForm");

leadForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const button = this.querySelector("button");
    const originalText = button.innerHTML;

    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    button.disabled = true;

    /*
    Example Pabbly integration:

    const webhookURL = "YOUR-PABBLY-WEBHOOK-URL";

    const response = await fetch(webhookURL, {
        method: "POST",
        body: new FormData(this)
    });

    if (!response.ok) throw new Error("Submission failed");
    */

    setTimeout(() => {
        button.innerHTML = '<i class="fa-solid fa-check"></i> Enquiry Submitted';
        button.style.background = "#16a34a";
        button.style.color = "#fff";

        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = "";
            button.style.color = "";
            button.disabled = false;
            leadForm.reset();
        }, 3000);
    }, 1000);
});
