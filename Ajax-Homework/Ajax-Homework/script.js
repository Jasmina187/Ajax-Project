
const API_KEY = 'your_cat_api_key';
const API_URL = 'https://api.thecatapi.com/v1/images/search?limit=9&page='; 
let currentPage = 1; 
document.getElementById('loadButton').addEventListener('click', () => {
    loadCatImages(currentPage);
    currentPage++;
});
async function loadCatImages(page) {
    try {
        const response = await fetch(`${API_URL}${page}`, {
            headers: {
                'x-api-key': API_KEY 
            }
        });
        const data = await response.json();
        if (!data || data.length === 0) {
            document.getElementById('noMoreCats').style.display = 'block';
            return;
        }
        const container = document.getElementById('catContainer');
        data.forEach(cat => {
            const col = document.createElement('div');
            col.className = 'col-md-4 col-lg-3';

            const card = document.createElement('div');
            card.className = 'card cat-card';
            const imgUrl = cat.url;
            const img = document.createElement('img');
            img.className = 'card-img-top';
            img.src = imgUrl;
            img.alt = 'Cute Cat';
            const cardBody = document.createElement('div');
            cardBody.className = 'card-body cat-info';
            const title = document.createElement('h5');
            title.className = 'card-title';
            title.textContent = 'Cute Cat 🐾';
            const likeButton = document.createElement('button');
            likeButton.className = 'btn-like';
            likeButton.textContent = 'Like';
            likeButton.addEventListener('click', () => {
                likeButton.classList.toggle('liked');
                likeButton.textContent = likeButton.classList.contains('liked') ? 'Liked ❤️' : 'Like';
            });
            cardBody.appendChild(title);
            cardBody.appendChild(likeButton);
            card.appendChild(img);
            card.appendChild(cardBody);
            col.appendChild(card);
            container.appendChild(col);
        });
    } catch (error) {
        console.error('Error loading cats:', error);
        alert('Failed to load cats!');
    }
}
loadCatImages(currentPage);

