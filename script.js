/* =========================
FILE: script.js
========================= */

// HAMBURGER
function toggleMenu(){
  document.querySelector(".navbar")
  .classList.toggle("active");
}

// ORDER WA
function orderWA(menu){

  let nomor = "6283136971932";

  let pesan =
  `Halo kak, saya mau order ${menu}`;

  window.open(
  `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`
  );

}

// HIDE NAVBAR
let lastScroll = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  let currentScroll = window.pageYOffset;

  if(currentScroll > lastScroll){
    header.style.top = "-120px";
  }else{
    header.style.top = "0";
  }

  lastScroll = currentScroll;

});

/* DROPDOWN HP */
const dropdownBtn =
document.querySelector(".dropdown-btn");

const dropdown =
document.querySelector(".dropdown");

dropdownBtn.addEventListener("click", function(e){

  /* KHUSUS MOBILE */
  if(window.innerWidth <= 768){

    e.preventDefault();

    dropdown.classList.toggle("active");

  }

});

/* =========================
FORM KONTAK BERFUNGSI
TAMBAHKAN DI script.js
========================= */

const contactForm =
document.querySelector(".contact-form form");

if(contactForm){

  contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    /* AMBIL INPUT */
    const pesan =
    document.querySelector("textarea").value;

    const nama =
    document.querySelector(
      'input[placeholder="Nama anda"]'
    ).value;

    const email =
    document.querySelector(
      'input[placeholder="Email anda"]'
    ).value;

    const perihal =
    document.querySelector(
      'input[placeholder="Perihal"]'
    ).value;

    /* NOMOR WA */
    const nomor =
    "6281281750096";

    /* FORMAT PESAN */
    const text =
`Halo Sate Malibu

Nama: ${nama}
Email: ${email}
Perihal: ${perihal}

Pesan:
${pesan}`;

    /* BUKA WHATSAPP */
    window.open(
      `https://wa.me/${nomor}?text=${encodeURIComponent(text)}`,
      "_blank"
    );

  });

}