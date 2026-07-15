const finishes = [
  "Sin pulir", "Brillado", "Matizado", "Busardeado o martelinado",
  "Ácido", "Century", "Sandblaseado", "Cepillado"
];

const measures = [
  "30.5 × 30.5 × 01", "30.5 × 30.5 × 02", "40.6 × largo libre × 01",
  "40.6 × largo libre × 02", "30.5 × largo libre × 02", "30.5 × largo libre × 01",
  "30 × largo libre × 01", "16\" × 16\" × 01", "16\" × 16\" × 02",
  "24\" × 24\" × 01", "24\" × 24\" × 02", "40 × largo libre × 01",
  "30 × 60 × 01", "40 × 60 × 01", "60 × 1.20 × 02", "60 × 60 × 02",
  "60 × largo libre × 02", "60 × largo libre × 01", "40 × 40 × 02",
  "40 × largo libre × 02", "40 × 60 × 02", "30 × 30 × 02",
  "30 × largo libre × 02", "Medida especial", "Lámina"
];

const products = [
  {name:"Avory", image:"images/avory.jpeg", tone:"Tono claro y cálido con apariencia suave.", position:"50% 21%"},
  {name:"Beige Maya", image:"images/beiga maya.jpeg", tone:"Beige natural con veta orgánica y elegante.", position:"50% 18%"},
  {name:"Blanco Arena", image:"images/blanco arena.jpeg", tone:"Mármol gris claro con textura sobria.", position:"50% 18%"},
  {name:"Blanco Bellagio", image:"images/blanco bellagio.jpeg", tone:"Blanco limpio con vetas sutiles y finas.", position:"50% 18%"},
  {name:"Blanco Cristal", image:"images/blanco cristal.jpeg", tone:"Blanco luminoso con acabado refinado.", position:"50% 18%"},
  {name:"Café Granate", image:"images/cafe granate.jpeg", tone:"Mármol café con carácter y profundidad visual.", position:"50% 19%"},
  {name:"Café Tabaco", image:"images/cafe tabaco.jpeg", tone:"Tono café tabaco de presencia clásica.", position:"50% 18%"},
  {name:"Crema Córdoba", image:"images/crema cordoba.jpeg", tone:"Crema uniforme y versátil para espacios cálidos.", position:"50% 18%"},
  {name:"Dorado Tepexi", image:"images/dorado tepexi.jpeg", tone:"Tono dorado suave, ideal para espacios elegantes.", position:"50% 18%"},
  {name:"Grey Galaxy", image:"images/grey galaxy.jpeg", tone:"Gris oscuro con veta llamativa y moderna.", position:"50% 18%"},
  {name:"Negro Querétaro", image:"images/muestra1.jpeg", tone:"Mármol oscuro con veta elegante y alto contraste.", position:"50% 18%"},
  {name:"Rojo Bresia", image:"images/rojo bresia.jpeg", tone:"Rojo cálido con veta dramática y distintiva.", position:"50% 18%"},
  {name:"Santo Tomás", image:"images/Santo tomas.jpeg", tone:"Tono café profundo con identidad sobria.", position:"50% 18%"},
  {name:"Serpentino", image:"images/serpentino.jpeg", tone:"Beige vetado con textura natural envolvente.", position:"50% 18%"},
  {name:"Travertino Fiorito", image:"images/travertino fiorito.jpeg", tone:"Travertino claro de apariencia clásica.", position:"50% 18%"},
  {name:"Travertino Rojo Fiorito", image:"images/travertino rojo fiorito.jpeg", tone:"Travertino rojizo con fuerte personalidad.", position:"50% 18%"},
  {name:"Travertino Rojo Veta", image:"images/travertino rojo veta.jpeg", tone:"Veta lineal rojiza con gran impacto visual.", position:"50% 18%"},
  {name:"Travertino Xalapa Veta", image:"images/trtavertino xalapa veta.jpeg", tone:"Beige claro vetado, de estilo cálido y uniforme.", position:"50% 18%"},
  {name:"Veteado", image:"images/veteado.jpeg", tone:"Textura vetada de inspiración contemporánea.", position:"50% 18%"},
  {name:"Xalapa Corte Fiorito", image:"images/xalapa corte fiorito.jpeg", tone:"Acabado beige con patrón natural y elegante.", position:"50% 18%"}
];

const track = document.querySelector("#carouselTrack");
const dots = document.querySelector("#carouselDots");
const title = document.querySelector("#productTitle");
const tone = document.querySelector("#productTone");
const finishList = document.querySelector("#finishList");
const measureColumns = document.querySelector("#measureColumns");
const prev = document.querySelector(".carousel-arrow.prev");
const next = document.querySelector(".carousel-arrow.next");
let current = products.findIndex(p => p.name === "Negro Querétaro");

function fillStaticInfo(){
  finishList.innerHTML = finishes.map(item => `<li>${item}</li>`).join("");

  const midpoint = Math.ceil(measures.length / 2);
  const firstColumn = measures.slice(0, midpoint);
  const secondColumn = measures.slice(midpoint);
  measureColumns.innerHTML = `
    <ul>${firstColumn.map(item => `<li>${item}</li>`).join("")}</ul>
    <ul>${secondColumn.map(item => `<li>${item}</li>`).join("")}</ul>
  `;
}

function visibleCards(){
  if(window.innerWidth <= 520) return 1;
  if(window.innerWidth <= 800) return 2;
  return 4;
}

function buildCarousel(){
  track.innerHTML = products.map((p,i) => `
    <article class="product-card ${i===current ? "active" : ""}" data-index="${i}" tabindex="0" role="button" aria-label="Ver ${p.name}">
      <div class="product-swatch" style="background-image:url('${p.image}'); background-position:${p.position};"></div>
      <div class="product-card-copy">
        <small>Mármol natural</small>
        <h4>${p.name}</h4>
        <p>${p.tone}</p>
      </div>
    </article>`).join("");

  dots.innerHTML = products.map((_,i) => `<button class="${i===current ? "active" : ""}" data-index="${i}" aria-label="Ir a ${products[i].name}"></button>`).join("");

  track.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("mouseenter", () => selectProduct(Number(card.dataset.index), false));
    card.addEventListener("click", () => selectProduct(Number(card.dataset.index), true));
    card.addEventListener("keydown", e => {
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        selectProduct(Number(card.dataset.index), true);
      }
    });
  });

  dots.querySelectorAll("button").forEach(dot => dot.addEventListener("click", () => selectProduct(Number(dot.dataset.index), true)));
  updateProductInfo();
  updateCarousel(false);
}

function updateProductInfo(){
  title.textContent = products[current].name;
  tone.textContent = products[current].tone;
  track.querySelectorAll(".product-card").forEach((card,i) => card.classList.toggle("active", i===current));
  dots.querySelectorAll("button").forEach((dot,i) => dot.classList.toggle("active", i===current));
}

function selectProduct(index, move=true){
  current = Math.max(0, Math.min(products.length - 1, index));
  updateProductInfo();
  if(move) updateCarousel(true);
}

function updateCarousel(animate=true){
  const cards = [...track.children];
  if(!cards.length) return;
  const visible = visibleCards();
  const maxStart = Math.max(0, products.length - visible);
  const start = Math.min(Math.max(current - Math.floor(visible/2), 0), maxStart);
  const gap = 16;
  const cardWidth = cards[0].getBoundingClientRect().width;
  track.style.transition = animate ? "transform .45s cubic-bezier(.22,.7,.2,1)" : "none";
  track.style.transform = `translateX(-${start * (cardWidth + gap)}px)`;
}

prev.addEventListener("click", () => selectProduct((current - 1 + products.length) % products.length, true));
next.addEventListener("click", () => selectProduct((current + 1) % products.length, true));
window.addEventListener("resize", () => updateCarousel(false));

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

fillStaticInfo();
buildCarousel();
