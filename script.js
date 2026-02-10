const resultsGrid = document.getElementById('resultsGrid');
const detailView = document.getElementById('detailView');
const detailContent = document.getElementById('detailContent');
const categorySelect = document.getElementById('categorySelect');
const searchBtn = document.getElementById('searchBtn');

// 1. ENDPOINT 1: Listado General
async function loadCategory() {
    const category = categorySelect.value;
    const url = `https://nekos.best/api/v2/${category}?amount=12`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        renderList(data.results, category);
    } catch (err) {
        console.error("Error cargando categoría", err);
    }
}

function renderList(items, category) {
    resultsGrid.style.display = 'grid';
    detailView.style.display = 'none';
    resultsGrid.innerHTML = '';

    items.forEach(item => {
        const filename = item.url.split('/').pop(); 
        
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.url}" alt="Anime">
            <p>Artista: ${item.artist_name || 'Desconocido'}</p>
            <button onclick="showDetail('${category}', '${filename}')">Ver Detalle</button>
        `;
        resultsGrid.appendChild(card);
    });
}

// 2. ENDPOINT 2: Detalle Completo
async function showDetail(category, filename) {
    const url = `https://nekos.best/api/v2/${category}/${filename}`;
    
    try {
        const res = await fetch(url);
        const data = await res.json();
        const item = data.results[0];

        resultsGrid.style.display = 'none';
        detailView.style.display = 'block';

        detailContent.innerHTML = `
            <img src="${item.url}" class="full-img">
            <div class="info">
                <h2>Categoría: ${category.toUpperCase()}</h2>
                <p><strong>Artista:</strong> ${item.artist_name || 'N/A'}</p>
                <p><strong>Enlace original:</strong> <a href="${item.artist_href}" target="_blank">Perfil del autor</a></p>
                <p><strong>URL Directa:</strong> ${item.url}</p>
            </div>
        `;
    } catch (err) {
        console.error("Error en el detalle", err);
    }
}

function closeDetail() {
    detailView.style.display = 'none';
    resultsGrid.style.display = 'grid';
}

searchBtn.addEventListener('click', loadCategory);
loadCategory();