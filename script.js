/* ===== SCRIPT.JS - SNEAKER MARKETPLACE ===== */

document.addEventListener('DOMContentLoaded', () => {

     /* ===== PRODUCT DATA ===== */
     const products = [
          {
               name: "Air Jordan 1 Retro",
               brand: "Nike",
               price: "$450",
               emoji: "👟",
               rating: "★★★★★ (234)",
               size: "Sizes 5-13"
          },
          {
               name: "Yeezy 700 V3",
               brand: "Adidas",
               price: "$320",
               emoji: "🏃",
               rating: "★★★★★ (156)",
               size: "Sizes 4-14"
          },
          {
               name: "Nike Dunk Low",
               brand: "Nike",
               price: "$120",
               emoji: "🎨",
               rating: "★★★★☆ (589)",
               size: "Sizes 5-13"
          },
          {
               name: "New Balance 990v6",
               brand: "New Balance",
               price: "$185",
               emoji: "👟",
               rating: "★★★★★ (312)",
               size: "Sizes 6-14"
          },
          {
               name: "Off-White Jordan 1",
               brand: "Nike x Off-White",
               price: "$1200",
               emoji: "✨",
               rating: "★★★★★ (89)",
               size: "Sizes 5-13"
          },
          {
               name: "Travis Scott Air Max",
               brand: "Nike",
               price: "$280",
               emoji: "🌟",
               rating: "★★★★★ (445)",
               size: "Sizes 5-14"
          },
          {
               name: "Adidas Ultra Boost",
               brand: "Adidas",
               price: "$180",
               emoji: "🚀",
               rating: "★★★★☆ (678)",
               size: "Sizes 5-13"
          },
          {
               name: "Puma RS-X",
               brand: "Puma",
               price: "$110",
               emoji: "💨",
               rating: "★★★★☆ (234)",
               size: "Sizes 6-14"
          }
     ];

     /* ===== RENDER PRODUCT GRID ===== */
     const productGrid = document.getElementById('productGrid');

     if (productGrid) {
          productGrid.innerHTML = products.map((product, index) => `
               <div class="product-card" data-index="${index}">
                    <div class="product-image">${product.emoji}</div>
                    <div class="product-info">
                         <p class="product-brand">${product.brand}</p>
                         <h3 class="product-name">${product.name}</h3>
                         <p class="product-price">${product.price}</p>
                         <p class="product-rating">${product.rating}</p>
                         <p class="product-size">${product.size}</p>
                         <button class="add-to-cart-btn" data-name="${product.name}">Add to Cart</button>
                    </div>
               </div>
          `).join('');
     }

     /* ===== CART FUNCTIONALITY ===== */
     let cartCount = 0;
     const cartBadge = document.querySelector('.cart-badge');
     const cartIcon = document.querySelector('.cart-icon');

     // Add to cart event listener
     document.addEventListener('click', (e) => {
          if (e.target.classList.contains('add-to-cart-btn')) {
               const productName = e.target.dataset.name;
               cartCount++;
               cartBadge.textContent = cartCount;

               // Visual feedback
               e.target.textContent = '✓ Added!';
               e.target.style.backgroundColor = '#28a745';

               setTimeout(() => {
                    e.target.textContent = 'Add to Cart';
                    e.target.style.backgroundColor = '#000';
               }, 1500);

               showNotification(`${productName} added to cart!`);
          }
     });

     // Cart icon click
     cartIcon.addEventListener('click', () => {
          if (cartCount === 0) {
               alert('Your cart is empty!');
          } else {
               alert(`You have ${cartCount} item${cartCount > 1 ? 's' : ''} in your cart!`);
          }
     });

     /* ===== SEARCH FUNCTIONALITY ===== */
     const searchBtn = document.querySelector('.search-btn');
     const searchInput = document.querySelector('.search-input');

     searchBtn.addEventListener('click', () => {
          const query = searchInput.value.toLowerCase();
          if (query.trim() === '') {
               alert('Please enter a search term');
               return;
          }

          const filtered = products.filter(p =>
               p.name.toLowerCase().includes(query) ||
               p.brand.toLowerCase().includes(query)
          );

          if (filtered.length === 0) {
               productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No sneakers found matching your search.</p>';
          } else {
               productGrid.innerHTML = filtered.map((product, index) => `
                    <div class="product-card" data-index="${index}">
                         <div class="product-image">${product.emoji}</div>
                         <div class="product-info">
                              <p class="product-brand">${product.brand}</p>
                              <h3 class="product-name">${product.name}</h3>
                              <p class="product-price">${product.price}</p>
                              <p class="product-rating">${product.rating}</p>
                              <p class="product-size">${product.size}</p>
                              <button class="add-to-cart-btn" data-name="${product.name}">Add to Cart</button>
                         </div>
                    </div>
               `).join('');
          }
     });

     // Search on Enter key
     searchInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') {
               searchBtn.click();
          }
     });

     /* ===== CATEGORY CLICK HANDLING ===== */
     document.querySelectorAll('.category-card').forEach(card => {
          card.addEventListener('click', () => {
               const categoryName = card.querySelector('h3').textContent;
               showNotification(`Browsing ${categoryName}...`);
               // You can add filtering logic here
          });
     });

     /* ===== NOTIFICATION SYSTEM ===== */
     function showNotification(message) {
          const notification = document.createElement('div');
          notification.style.cssText = `
               position: fixed;
               bottom: 20px;
               right: 20px;
               background-color: #28a745;
               color: white;
               padding: 15px 25px;
               border-radius: 4px;
               box-shadow: 0 4px 12px rgba(0,0,0,0.15);
               z-index: 1000;
               animation: slideIn 0.3s ease-in-out;
          `;
          notification.textContent = message;
          document.body.appendChild(notification);

          setTimeout(() => {
               notification.style.animation = 'slideOut 0.3s ease-in-out';
               setTimeout(() => notification.remove(), 300);
          }, 2500);
     }

     /* ===== SMOOTH SCROLL FOR NAVIGATION ===== */
     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', (e) => {
               const href = anchor.getAttribute('href');
               if (href !== '#' && document.querySelector(href)) {
                    e.preventDefault();
                    document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
               }
          });
     });
});

/* ===== CSS ANIMATIONS ===== */
const style = document.createElement('style');
style.textContent = `
     @keyframes slideIn {
          from {
               transform: translateX(400px);
               opacity: 0;
          }
          to {
               transform: translateX(0);
               opacity: 1;
          }
     }

     @keyframes slideOut {
          from {
               transform: translateX(0);
               opacity: 1;
          }
          to {
               transform: translateX(400px);
               opacity: 0;
          }
     }
`;
document.head.appendChild(style);
