function toggleMenu(){const nav=document.getElementById("navigation");if(nav)nav.classList.toggle("open")}
function closeMenu(){const nav=document.getElementById("navigation");if(nav)nav.classList.remove("open")}
document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".copyright-year").forEach(el=>el.textContent=new Date().getFullYear());document.querySelectorAll(".main-nav a").forEach(link=>link.addEventListener("click",closeMenu))});
