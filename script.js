document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const filterBtn = document.getElementById('filterBtn');
    const sortBtn = document.getElementById('sortBtn');
    const productGrid = document.getElementById('productGrid');
    const cards = Array.from(productGrid.getElementsByClassName('product-card'));
    const activeFilters = document.getElementById('activeFilters');
    const filterStatus = document.getElementById('filterStatus');
    const sortStatus = document.getElementById('sortStatus');

    let currentFilter = 'all';
    let currentSort = 'default';

    const rarities = ['all', 'secret rare', 'holo rare', 'ultra rare', 'v rare'];
    const sortModes = ['default', 'price-asc', 'price-desc'];

    // Search Functionality
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        filterCards(term, currentFilter);
    });

    // Filter Button Logic (Cycle)
    const handleFilter = () => {
        const currentIndex = rarities.indexOf(currentFilter);
        const nextIndex = (currentIndex + 1) % rarities.length;
        currentFilter = rarities[nextIndex];

        updateStatusDisplay();
        filterCards(searchInput.value.toLowerCase(), currentFilter);
    };

    const rightFilterBtn = document.getElementById('rightFilterBtn');
    if (rightFilterBtn) rightFilterBtn.addEventListener('click', handleFilter);

    // Sort Button Logic (Cycle)
    const handleSort = () => {
        const currentIndex = sortModes.indexOf(currentSort);
        const nextIndex = (currentIndex + 1) % sortModes.length;
        currentSort = sortModes[nextIndex];

        updateStatusDisplay();
        sortCards(currentSort);
    };

    const rightSortBtn = document.getElementById('rightSortBtn');
    if (rightSortBtn) rightSortBtn.addEventListener('click', handleSort);

    function updateStatusDisplay() {
        if (currentFilter === 'all' && currentSort === 'default') {
            activeFilters.style.display = 'none';
            return;
        }

        activeFilters.style.display = 'flex';

        if (currentFilter !== 'all') {
            filterStatus.textContent = `FILTER: ${currentFilter.toUpperCase()}`;
        } else {
            filterStatus.textContent = '';
        }

        if (currentSort !== 'default') {
            const sortText = currentSort === 'price-asc' ? 'PRICE: LOW -> HIGH' : 'PRICE: HIGH -> LOW';
            sortStatus.textContent = `SORT: ${sortText}`;
        } else {
            sortStatus.textContent = '';
        }
    }

    function filterCards(searchTerm, rarity) {
        cards.forEach(card => {
            const name = card.dataset.name;
            const cardRarity = card.dataset.rarity;

            const matchesSearch = name.includes(searchTerm);
            const matchesRarity = rarity === 'all' || cardRarity === rarity;

            if (matchesSearch && matchesRarity) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    function sortCards(mode) {
        const sortedCards = [...cards];

        if (mode === 'price-asc') {
            sortedCards.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
        } else if (mode === 'price-desc') {
            sortedCards.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
        } else {
            // Default order (DOM order) - we can just reload or keep as is if we didn't shuffle
            // For simplicity, we'll just re-append in original order if we stored it, 
            // but here we'll just re-append based on the current sorted array which is fine.
            // Actually, to restore default, we might need the original index.
            // Let's just sort by name as a fallback or keep current if 'default' means 'no sort applied'
            // But since we are re-appending, 'default' might need to be handled better.
            // Let's assume 'default' is just 'Sort by Name' for now or we can add an index.
            // We'll just sort by ID or something if we had it. 
            // Let's just leave it as is for 'default' (no op) or sort by name.
            sortedCards.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
        }

        // Re-append cards in new order
        productGrid.innerHTML = '';
        sortedCards.forEach(card => productGrid.appendChild(card));

        // Re-apply filter to ensure hidden cards stay hidden
        filterCards(searchInput.value.toLowerCase(), currentFilter);
    }
});
