function getCollectionFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('collection');
}

let cards = [];
const productsGrid = document.getElementById('productsGrid');

async function displayProducts() {
    const collection = getCollectionFromURL();
    if (!collection) return;
    let a = await fetch(`/Collections/${collection}/Products/`);
    let response = await a.text();
    let div = document.createElement('div');
    div.innerHTML = response;
    let anchors = div.getElementsByTagName('a');
    let array = Array.from(anchors);
    let productInfos = [];
    for (let index = 0; index < array.length; index++) {
        const e = array[index];
        if (e.href.includes(`/Collections/${collection}/Products/`)) {
            let folder = e.href.split('/').slice(-2)[1];
            try {
                let infoRes = await fetch(`/Collections/${collection}/Products/${folder}/info.json`);
                let info = await infoRes.json();
                productInfos.push({ info, folder });
            } catch (err) {
                // skip if info.json not found
            }
        }
    }
    // Sort products by id
    productInfos.sort((a, b) => a.info.id - b.info.id);
    cards = [];
    for (const { info, folder } of productInfos) {
        let card = `<div class="product-card" data-product-id="${info.id}" onclick="openSizeModal(${JSON.stringify(info).replace(/"/g, '&quot;')})">
            <div class="product-image">
                <img src="/Collections/${collection}/Products/${folder}/cover.jpg" alt="${info.name}" loading="lazy">
                ${renderLabels(info.labels, info.inStock)}
                <button class="favorite-btn ${favorites.has(info.id) ? 'active' : ''}"
                        onclick="toggleFavorite(${info.id})">
                        <i class="fas fa-heart"></i>
                    </button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${info.name}</h3>
                <p class="product-fit">${info.fit || ''}</p>
                <p class="product-color">${info.color || ''}</p>
                <div class="product-price">${info.price ? '$' + info.price : ''}</div>
            </div>
        </div>`;
        cards.push(card);
    }
    if (productsGrid) productsGrid.innerHTML = cards.join('');
}

document.addEventListener('DOMContentLoaded', function () {
    displayProducts();
    setupEventListeners();
});

// State management
let favorites = new Set();
let selectedProduct = null;

// DOM elements
const sizeModal = document.getElementById('sizeModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModal');

function setupEventListeners() {
    closeModalBtn.addEventListener('click', closeSizeModal);
    modalOverlay.addEventListener('click', closeSizeModal);

    // Size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}
function renderLabels(labels, inStock) {
    if (!inStock) {
        return '<span class="product-label label-stock">OUT OF STOCK</span>';
    }

    if (labels.includes('new') && labels.includes('improved')) {
        return '<span class="product-label label-improved">NEW & IMPROVED</span>';
    } else if (labels.includes('new')) {
        return '<span class="product-label label-new">NEW</span>';
    }

    return '';
}


// Toggle favorite
function toggleFavorite(productId) {
    if (favorites.has(productId)) {
        favorites.delete(productId);
    } else {
        favorites.add(productId);
    }

    const favoriteBtn = document.querySelector(`[data-product-id="${productId}"] .favorite-btn`);
    favoriteBtn.classList.toggle('active');

    // Add a small animation
    favoriteBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        favoriteBtn.style.transform = '';
    }, 150);
}

// Open size selection modal
function openSizeModal(product) {
    selectedProduct = product;
    sizeModal.classList.add('active');
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close size selection modal
function closeSizeModal() {
    sizeModal.classList.remove('active');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    selectedProduct = null;

    // Reset size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}

// Add keyboard navigation support
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && sizeModal.classList.contains('active')) {
        closeSizeModal();
    }
});

// Prevent modal close when clicking inside modal content
document.querySelector('.size-modal-content').addEventListener('click', function (e) {
    e.stopPropagation();
});

// Add smooth hover effects
document.addEventListener('mouseover', function (e) {
    if (e.target.closest('.product-card')) {
        const card = e.target.closest('.product-card');
        card.style.transform = 'translateY(-2px)';
    }
});

document.addEventListener('mouseout', function (e) {
    if (e.target.closest('.product-card')) {
        const card = e.target.closest('.product-card');
        card.style.transform = '';
    }
});

// Hamburger/mobile nav logic (if not already present)
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
const mobileNavClose = document.getElementById('mobile-nav-close');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function openMobileNav() {
  hamburger.classList.add('active');
  mobileNav.classList.add('active');
  document.body.classList.add('mobile-nav-open');
}
function closeMobileNav() {
  hamburger.classList.remove('active');
  mobileNav.classList.remove('active');
  document.body.classList.remove('mobile-nav-open');
}

hamburger.addEventListener('click', openMobileNav);
mobileNavClose.addEventListener('click', closeMobileNav);
mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileNav));