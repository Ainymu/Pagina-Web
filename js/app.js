document.addEventListener('DOMContentLoaded', async () => {
    const DATA_URL = './data/games.json';
    
    // Limpiar TODO el caché obsoleto
    localStorage.clear();
    sessionStorage.clear();
    
    const launchesContainer = document.getElementById('launches-container');
    const popularContainer = document.getElementById('popular-container');
    const gamesContainer = document.getElementById('games-container');
    const categorySelect = document.getElementById('category-filter');
    const clearFilterBtn = document.getElementById('clear-filter');
    const gamesCount = document.getElementById('games-count');
    const gameModal = document.getElementById('gameModal');
    const closeBtn = document.querySelector('.close');

    let games = [];

    // Cargar datos
    async function loadGames() {
        try {
            const response = await fetch(DATA_URL);
            if (!response.ok) throw new Error('Error al cargar datos');
            games = await response.json();
            console.log('Games cargados:', games.length, games.map(g => g.id));
            localStorage.setItem('games_cache', JSON.stringify(games));
            return true;
        } catch (error) {
            console.warn('Usando datos en caché:', error);
            const cached = localStorage.getItem('games_cache');
            if (cached) {
                games = JSON.parse(cached);
                return true;
            }
            console.error('No se pudieron cargar los datos:', error);
            return false;
        }
    }

    // Crear tarjeta de juego
    function createGameCard(game) {
        const categories = game.categories.slice(0, 3);
        const categoryBadges = categories
            .map(cat => `<span class="category-badge">${formatCategory(cat)}</span>`)
            .join('');

        const ratingHtml = game.rating ? `<div class="rating">⭐ ${game.rating}/10</div>` : '';
        const launchDateHtml = game.launchDate ? `<div class="launch-date">📅 ${formatDate(game.launchDate)}</div>` : '';
        
        // Construir ruta de imagen automáticamente basada en el ID
        const imageUrl = `images/${game.id}.jpg?v=${Date.now()}`;
        console.log(`Cargando imagen: ${imageUrl}`);
        const imageHtml = `<img src="${imageUrl}" alt="${game.title}" loading="lazy" onerror="console.log('Error cargando: ${game.id}.jpg'); this.parentElement.innerHTML='<div class=&quot;image-placeholder&quot;><span>📷</span><p>Añade imagen aquí</p></div>'">`;

        return `
            <div class="game-card" data-categories="${game.categories.join(',')}" data-game-id="${game.id}">
                <div class="card-image-container">
                    ${imageHtml}
                </div>
                <div class="card-content">
                    <div class="categories">${categoryBadges}</div>
                    ${ratingHtml}
                    ${launchDateHtml}
                    <span class="duration">${game.duration}</span>
                    <h3>${game.title}</h3>
                    <p>${game.description}</p>
                    <button class="btn-card" onclick="openGameModal('${game.id}')">Explorar</button>
                </div>
            </div>
        `;
    }

    // Formatear categoría
    function formatCategory(category) {
        return category
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    // Formatear fecha
    function formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    }

    // Poblar select de filtros
    function populateFilterSelect() {
        const uniqueCategories = new Set();
        games.forEach(game => {
            game.categories.forEach(cat => uniqueCategories.add(cat));
        });

        const sortedCategories = Array.from(uniqueCategories).sort();
        sortedCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = formatCategory(category);
            categorySelect.appendChild(option);
        });
    }

    // Renderizar lanzamientos
    function renderLaunches() {
        const launches = games.filter(g => g.isLaunch).slice(0, 3);
        launchesContainer.innerHTML = launches.map(game => createGameCard(game)).join('');
    }

    // Renderizar populares
    function renderPopular() {
        const popular = games.filter(g => g.isPopular).slice(0, 3);
        popularContainer.innerHTML = popular.map(game => createGameCard(game)).join('');
    }

    // Renderizar juegos del catálogo
    function renderGames(gamesToRender) {
        gamesContainer.innerHTML = gamesToRender.map(game => createGameCard(game)).join('');
        const count = gamesToRender.length;
        gamesCount.innerHTML = `Mostrando <strong>${count}</strong> juego${count !== 1 ? 's' : ''}`;
    }

    // Aplicar filtro
    function applyFilter(category) {
        let filtered = games;

        if (category !== '') {
            filtered = games.filter(game =>
                game.categories.includes(category)
            );
        }

        renderGames(filtered);
        localStorage.setItem('last_filter', category);
        updateFilterUI(category);
    }

    // Actualizar UI del filtro
    function updateFilterUI(category) {
        if (category === '') {
            clearFilterBtn.style.display = 'none';
        } else {
            clearFilterBtn.style.display = 'inline-block';
        }
    }

    // Event listeners
    categorySelect.addEventListener('change', (e) => {
        applyFilter(e.target.value);
    });

    clearFilterBtn.addEventListener('click', () => {
        categorySelect.value = '';
        applyFilter('');
    });

    // Inicializar
    (async () => {
        // Limpiar cache antiguo
        localStorage.removeItem('games_cache');
        localStorage.removeItem('last_filter');
        
        if (await loadGames()) {
            populateFilterSelect();
            renderLaunches();
            renderPopular();
            
            const lastFilter = localStorage.getItem('last_filter') || '';
            if (Array.from(categorySelect.options).some(o => o.value === lastFilter)) {
                categorySelect.value = lastFilter;
            }
            applyFilter(lastFilter);
        }
    })();
});

// Función global para abrir modal
function openGameModal(gameId) {
    const gameModal = document.getElementById('gameModal');
    const games = JSON.parse(localStorage.getItem('games_cache') || '[]');
    const game = games.find(g => g.id === gameId);
    
    if (!game) return;

    // Rellenar imagen - construir ruta automáticamente
    const modalImage = document.getElementById('modalImage');
    const imageUrl = `images/${game.id}.jpg?v=${Date.now()}`;
    modalImage.src = imageUrl;
    modalImage.onerror = function() {
        this.style.display = 'none';
        this.parentElement.innerHTML = '<div class="image-placeholder"><span>📷</span><p>Añade imagen aquí</p></div>';
    };
    modalImage.style.display = 'block';

    document.getElementById('modalTitle').textContent = game.title;
    document.getElementById('modalDuration').textContent = game.duration;
    document.getElementById('modalDeveloper').textContent = game.developer || 'No especificado';
    document.getElementById('modalPublisher').textContent = game.publisher || 'No especificado';
    document.getElementById('modalPlatforms').textContent = (game.platforms || []).join(', ') || 'No especificado';
    document.getElementById('modalDetailedInfo').textContent = game.detailedInfo || game.description;
    
    if (game.rating) {
        document.getElementById('modalRating').textContent = `⭐ ${game.rating}/10`;
        document.getElementById('modalRating').style.display = 'inline-block';
    } else {
        document.getElementById('modalRating').style.display = 'none';
    }

    // Rellenar características
    const featuresList = document.getElementById('modalFeaturesList');
    featuresList.innerHTML = '';
    if (game.features) {
        game.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });
    }

    // Rellenar categorías
    const categoriesList = document.getElementById('modalCategoriesList');
    categoriesList.innerHTML = '';
    if (game.categories) {
        game.categories.forEach(cat => {
            const span = document.createElement('span');
            span.className = 'modal-category-badge';
            span.textContent = formatCategoryGlobal(cat);
            categoriesList.appendChild(span);
        });
    }

    // Mostrar modal
    gameModal.style.display = 'block';
}

// Cerrar modal
document.addEventListener('DOMContentLoaded', () => {
    const gameModal = document.getElementById('gameModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.onclick = () => {
            gameModal.style.display = 'none';
        };
    }

    // Cerrar modal al hacer clic fuera
    window.onclick = (event) => {
        if (event.target === gameModal) {
            gameModal.style.display = 'none';
        }
    };
});

// Función auxiliar para formatear categorías (global)
function formatCategoryGlobal(category) {
    return category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}