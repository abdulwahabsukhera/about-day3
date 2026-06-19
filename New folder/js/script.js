// Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Active class remove/add
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filter = btn.getAttribute('data-filter');
    
    menuCards.forEach(card => {
      if(filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Search Functionality - Bonus
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keyup', () => {
  const searchText = searchInput.value.toLowerCase();
  
  menuCards.forEach(card => {
    const dishName = card.querySelector('h3').textContent.toLowerCase();
    if(dishName.includes(searchText)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
});