let menuicon=document.querySelector("#menu-icons")
let navebar=document.querySelector(".navebar")
menuicon.onclick=()=>{
    menuicon.classList.toggle("fa-xmark")
    navebar.classList.toggle("active")
}
let section=document.querySelector("section")
let navlinks=document.querySelectorAll("header navbar a");
window.onscroll=()=>{
    section.forEach(sec=>{
        let top=window.scrollY
        let offset=sec.offsetTop-150;
        let height=sec.offsetHeight;
        let id=sec.getAttribute("id");
     if (top >= offset && top < offset + height) {             
    navlinks.forEach(link => {                 
        link.classList.remove("active");                 
        document.querySelector('header nav a[href="#' + id + '"]').classList.add("active");             
    }); 
};

    });
    let header=document.querySelector("header")
    header.classList.toggle("sticky",window.scrollY>100)
    menuicon.classList.remove("fa-xmark");
    navebar.classList.remove("active")

};
 ScrollReveal({
    distance:"80px",
    duration:2000,
    delay:200,

  });
  ScrollReveal().reveal('.home-content',{ origin:"top" });
ScrollReveal().reveal('.home-img,.service-continer,portfolio-box,.contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-contact h1,.about-img', { origin:'left' });
ScrollReveal().reveal('.home-contact p,about-content', { origin: 'right' });