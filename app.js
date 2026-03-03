document.addEventListener("DOMContentLoaded", function () {

   

    // ================= SIDEBAR =================

    const sideBar = document.querySelector('.sidebar');
    const menu = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');

    menu?.addEventListener("click", function () {
        sideBar.classList.remove("close-sidebar");
        sideBar.classList.add("open-sidebar");
    });

    closeIcon?.addEventListener("click", function () {
        sideBar.classList.remove("open-sidebar");
        sideBar.classList.add("close-sidebar");
    });


    // ================= HEADER ICON LINKS =================

    const iconLinks = {
        leetcode: "https://leetcode.com/u/_bhoomi_tayal_20/",
        github: "https://github.com/bhoomitayal20",
        linkedin: "https://www.linkedin.com/in/bhoomi-tayal-aa8889294/",
        gmail: "mailto:bhoomitayal20@gmail.com"
    };

    document.querySelectorAll(".box-icons p").forEach(icon => {
        icon.addEventListener("click", function () {
            const type = this.dataset.link;
            if (iconLinks[type]) {
                window.open(iconLinks[type], "_blank");
            }
        });
    });


    // ================= NAVIGATION SCROLL =================

    document.querySelectorAll("[data-scroll]").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const section = document.getElementById(this.dataset.scroll);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        });
    });


    // ================= PROJECT BUTTONS =================

    document.querySelectorAll(".project-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            if (this.dataset.url) {
                window.open(this.dataset.url, "_blank");
            }
        });
    });


    // ================= CONTACT EMAIL =================

    const contactBtn = document.getElementById("contact-submit");

    if (contactBtn) {
        contactBtn.addEventListener("click", function () {

            const name = document.querySelector("input[placeholder='Your Full name']")?.value;
            const email = document.querySelector("input[placeholder='Your Email']")?.value;
            const message = document.querySelector(".input-message")?.value;

            const mailBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0AMessage: ${message}`;

            window.location.href =
                `mailto:bhoomitayal20@gmail.com?subject=Portfolio Contact&body=${mailBody}`;
        });
    }
    // ================= BACKGROUND VIDEO FIX =================

const bgVideo = document.querySelector(".back-vid");

if (bgVideo) {
    bgVideo.muted = true;
    bgVideo.setAttribute("muted", "");
    bgVideo.setAttribute("playsinline", "");
    bgVideo.play().catch(error => {
        console.log("Autoplay prevented:", error);
    });
}

});