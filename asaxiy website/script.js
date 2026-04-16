const track = document.querySelector('.slider__track');
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let counter = 1;
const size = 100;

function moveSlider() {
    track.style.transition = "transform 0.5s ease-in-out";
    track.style.transform = `translateX(${-size * counter}%)`;
}

function nextSlide() {
    if (counter >= slides.length - 1) return;
    counter++;
    moveSlider();
}

function prevSlide() {
    if (counter <= 0) return;
    counter--;
    moveSlider();
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetTimer();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetTimer();
});

track.addEventListener('transitionend', () => {
    if (counter === slides.length - 1) {
        track.style.transition = "none";
        counter = 1;
        track.style.transform = `translateX(${-size * counter}%)`;
    }
    if (counter === 0) {
        track.style.transition = "none";
        counter = slides.length - 2;
        track.style.transform = `translateX(${-size * counter}%)`;
    }
});

let autoPlayInterval = setInterval(nextSlide, 3000); 

function resetTimer() {
    clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(nextSlide, 3000);
}






// let cart = [];
// let wishlist = [];

// function displayBooks(books) {
//     const bookList = document.getElementById('book-list');

//     books.forEach(book => {
//         const isLiked = wishlist.some(item => item.id === book.id);
        
//         const img = book.img;
//         const price = book.price;
//         const title = book.title;

//         const card = `
//             <div class="card" id="${book.id}">
//                 <img src="${img}" alt="${title}" class="book-img">
//                 <div class="book-info">
//                     <h3>${title}</h3>
//                     <p class="price">${price.toLocaleString()} so'm</p>
//                 </div>
//                 <div class="card-actions">
//                     <button class="btn-icon wishlist ${isLiked ? 'active' : ''}" 
//                             onclick="toggleWishlist('${book.id}')">
//                         <i class="fas fa-heart"></i>
//                     </button>
//                     <button class="btn-icon cart" 
//                             onclick="addToCart('${book.id}')">
//                         <i class="fas fa-shopping-cart"></i>
//                     </button>
//                 </div>
//             </div>
//         `;

//         bookList.innerHTML += card;
//     });
// }
// displayCards()




// 1. CSS qismini yangilash (O'chirish tugmasi uchun)
const style = document.createElement('style');
style.innerHTML = `
    .custom-modal {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.6); display: flex; 
        justify-content: center; align-items: center; z-index: 9999;
        font-family: sans-serif;
    }
    .modal-content {
        background: #fff; padding: 20px; border-radius: 12px;
        width: 90%; max-width: 450px; position: relative;
        max-height: 80vh; overflow-y: auto;
    }
    .close-modal { position: absolute; right: 15px; top: 10px; cursor: pointer; font-size: 25px; }
    
    .modal-item { 
        display: flex; align-items: center; gap: 15px;
        padding: 10px 0; border-bottom: 1px solid #eee; 
    }
    .modal-item img { width: 50px; height: 50px; object-fit: contain; }
    .item-details { flex: 1; }
    
    /* O'chirish tugmasi stili */
    .delete-item {
        background: #ff4d4d; color: white; border: none;
        padding: 5px 10px; border-radius: 6px; cursor: pointer;
        font-size: 12px; transition: 0.2s;
    }
    .delete-item:hover { background: #cc0000; }

    .search-grid-mode {
        display: flex !important; flex-wrap: wrap !important;
        gap: 20px !important; justify-content: flex-start !important;
    }
    .search-grid-mode > * { width: calc(25% - 15px) !important; min-width: 200px; }
    .heart-active { filter: invert(21%) sepia(100%) saturate(7414%) hue-rotate(359deg) brightness(94%) contrast(117%) !important; }
`;
document.head.appendChild(style);

// 2. Ma'lumotlar
let favorites = JSON.parse(localStorage.getItem('fav_data')) || [];
let cart = JSON.parse(localStorage.getItem('cart_data')) || [];

const badges = document.querySelectorAll('.badge'); 
const searchInput = document.querySelector('.search-input');
const navItems = document.querySelectorAll('.nav-item');

const updateUI = () => {
    if (badges[0]) badges[0].innerText = cart.length;
    if (badges[1]) badges[1].innerText = favorites.length;
    localStorage.setItem('fav_data', JSON.stringify(favorites));
    localStorage.setItem('cart_data', JSON.stringify(cart));
};

// 3. O'chirish funksiyasi
const removeItem = (type, index) => {
    if (type === 'cart') {
        cart.splice(index, 1);
        openUnifiedModal("Savatcha", cart, 'cart');
    } else {
        favorites.splice(index, 1);
        openUnifiedModal("Sevimlilar", favorites, 'fav');
    }
    updateUI();
};

// 4. Modal Funksiyasi (O'chirish tugmasi bilan)
const openUnifiedModal = (title, list, type) => {
    let total = list.reduce((sum, i) => sum + parseInt(i.price.replace(/\D/g, '') || 0), 0);
    
    // Eski modalni tozalash
    const existingModal = document.querySelector('.custom-modal');
    if (existingModal) existingModal.remove();

    const html = `
        <div class="custom-modal">
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h3 style="color:#006bff; margin-bottom:15px;">${title}</h3>
                <div class="modal-list-container">
                    ${list.length === 0 ? '<p style="text-align:center; color:#999;">Ro\'yxat bo\'sh</p>' : list.map((i, index) => `
                        <div class="modal-item">
                            <img src="${i.img}">
                            <div class="item-details">
                                <p style="margin:0; font-size:13px;">${i.name}</p>
                                <b>${i.price}</b>
                            </div>
                            <button class="delete-item" onclick="removeItem('${type}', ${index})">O'chirish</button>
                        </div>
                    `).join('')}
                </div>
                <div style="margin-top:15px; border-top:2px solid #eee; padding-top:10px; text-align:right;">
                    <b>Jami: ${total.toLocaleString()} so'm</b>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
    
    const m = document.querySelector('.custom-modal');
    m.querySelector('.close-modal').onclick = () => m.remove();
    m.onclick = (e) => { if(e.target === m) m.remove(); };
};

// Global funksiyani oynaga biriktirish (onclick ishlashi uchun)
window.removeItem = removeItem;

// 5. Avtomatik Qidiruv va boshqa hodisalar (Oldingi mantiq)
searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    const allCards = document.querySelectorAll('.card-box, .one-card, .card-div');
    if (allCards.length > 0) {
        const parent = allCards[0].parentElement;
        val.length > 0 ? parent.classList.add('search-grid-mode') : parent.classList.remove('search-grid-mode');
        allCards.forEach(card => {
            card.style.display = card.innerText.toLowerCase().includes(val) ? "flex" : "none";
        });
    }
});

document.addEventListener('click', (e) => {
    const card = e.target.closest('.card-box, .one-card, .card-div');
    if (!card) return;

    const item = {
        name: (card.querySelector('.product-name, p, h3')).innerText.split('\n')[0].trim(),
        price: (card.querySelector('.narx, .blue, .h3')).innerText.trim(),
        img: card.querySelector('img').src
    };

    if (e.target.classList.contains('heart-icon')) {
        const idx = favorites.findIndex(f => f.name === item.name);
        idx === -1 ? favorites.push(item) : favorites.splice(idx, 1);
        e.target.classList.toggle('heart-active');
        updateUI();
    }

    if (e.target.closest('.cart-icon') || e.target.innerText.toLowerCase().includes('xarid')) {
        cart.push(item);
        updateUI();
    }
});

if (navItems[3]) navItems[3].onclick = () => openUnifiedModal("Savatcha", cart, 'cart');
if (navItems[4]) navItems[4].onclick = () => openUnifiedModal("Sevimlilar", favorites, 'fav');

updateUI();



function scrollSlider(direction) {
    const slider = document.getElementById('slider');
    
    // Bir marta bosilganda qancha masofaga surilishi (Card + Gap)
    const scrollStep = 300; 
    
    if (direction === 1) {
      // O'ngga surish
      slider.scrollLeft += scrollStep;
    } else {
      // Chapga surish
      slider.scrollLeft -= scrollStep;
    }
  }

  function scrollSlider(direction) {
    const slider = document.getElementById('slider');
    
    // Bir marta bosilganda qancha masofaga surilishi (Card + Gap)
    const scrollStep = 300; 
    
    if (direction === 1) {
      // O'ngga surish
      slider.scrollLeft += scrollStep;
    } else {
      // Chapga surish
      slider.scrollLeft -= scrollStep;
    }
  }


  function scrollSlider(direction) {
    const slider = document.getElementById('promo-slider');
    const scrollStep = 300; 
    
    if (direction === 1) {
      slider.scrollLeft += scrollStep;
    } else {
      slider.scrollLeft -= scrollStep;
    }
  }













// <button onclick="toggleWishlist(${item.id}); renderWishlistInModal();" style="color:red; border:none; background:none; cursor:pointer;">&times;</button>