let cardContainer = document.querySelector(".collections-grid")
let cards = []
async function displayAlbums() {
  let a = await fetch(`/collections/`)
  let response = await a.text();
  // console.log(response)
  let div = document.createElement("div")
  div.innerHTML = response;
  let anchors = div.getElementsByTagName("a")
  let array = Array.from(anchors)
  for (let index = 0; index < array.length; index++) {
    const e = array[index];


    if (e.href.includes("/collections/")) {
      let folder = e.href.split("/").slice(-1)[0]
      console.log(folder)
      // Get the metadata of the folder

      let a = await fetch(`/collections/${folder}/info.json`)
      let response = await a.json();
      // console.log(response)
      let card = `<div class="product-card">
                    <div class="product-image">
                    <img 
                    src="/Collections/${folder}/cover.jpg" 
                        alt="Urban Collection"
                      />
                      <div class="product-badge">NEW</div>
                      </div>
                      <div class="product-details">
                      <h3 class="product-title">${response.title}</h3>
                      <p class="product-description">${response.description}</p>
                      <div class="product-footer">
                      <span class="product-price">${response.PriceRange}</span>
                      <a href="/Edits/template.html?collection=${folder}" class="product-link">
                      Shop Now
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                      </a>
                      </div>
                      </div>
                      </div>`
      cards.push(card);

    }
  }
  cardContainer.innerHTML = cards.slice(0, 3).join("")
}

displayAlbums();
function main(){
  document.querySelector(".view-all-btn").addEventListener("click", () => {
    cardContainer.innerHTML = cards.join("")
    document.querySelector(".view-all-btn").style.display = "none";
  })
}
main() 

// Hamburger menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
});

// Optional: Close menu when a link is clicked
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });
});