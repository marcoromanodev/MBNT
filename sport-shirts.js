const sportShirts = [
    { id: 'sport-1', name: 'SPORT Angel Tee', front: 'sport1front.png', back: 'sport1back.png' },
    { id: 'sport-2', name: 'SPORT Reap Tee', front: 'Sport_front.png', back: 'sport2back.png' },
    { id: 'sport-3', name: 'SPORT Twins Tee', front: 'Sport_front.png', back: 'sport3back.png' },
    { id: 'sport-4', name: 'SPORT Sharkz Tee', front: 'Sport_front.png', back: 'sport4back.png' },
    { id: 'sport-5', name: 'SPORT Sta*rs Tee', front: 'Sport_front.png', back: 'sport5back.png' },
    { id: 'sport-6', name: 'SPORT Distortion Tee', front: 'sport6front.png', back: 'sport6back.png' },
    { id: 'xolo-sport', name: 'SPORT XoLo Tee', front: 'xolosportfront.png' }
];

function showSportShirts(grid) {
    for (const shirt of sportShirts) {
        const card = document.createElement('div');
        card.className = 'product-item';
        card.dataset.sportId = shirt.id;
        card.innerHTML = `
            <a href="sport-shirt.html?shirt=${shirt.id}">
                <img src="${shirt.back || shirt.front}" alt="${shirt.name}">
                <div class="product-info">
                    <p>${shirt.name}</p>
                </div>
            </a>`;
        grid.append(card);
    }
}

function showSportShirt(item) {
    const id = new URLSearchParams(location.search).get('shirt');
    const shirt = sportShirts.find(entry => entry.id === id);
    if (!shirt) {
        location.replace('/sport');
        return;
    }

    item.dataset.product = shirt.name;
    const name = shirt.name;
    document.title = name + ' | MaybeNot';
    item.querySelector('h1').textContent = name;
    const slider = item.querySelector('.image-slider');
    const img = slider.querySelector('img');
    img.src = shirt.front;
    img.alt = name;
    slider.dataset.images = [shirt.front, shirt.back].filter(Boolean).join(',');
    if (!shirt.back) slider.querySelectorAll('button').forEach(button => button.remove());
    const color = item.querySelector('.color-option');
    color.dataset.image = shirt.front;
    color.dataset.images = slider.dataset.images;

    item.dataset.sportId = shirt.id;
}

async function loadSportPrices() {
    await loadStripeConfig();
    const endpoint = new URL('/api/stripe/sport-prices', stripeSettings.checkoutEndpoint);
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error('Sport pricing unavailable');
    const prices = await response.json();
    for (const item of document.querySelectorAll('[data-sport-id]')) {
        const price = prices[item.dataset.sportId];
        if (!price || !Number.isSafeInteger(price.cents) || price.cents <= 0 ||
            !/^price_[a-zA-Z0-9]+$/.test(price.id)) continue;
        const amount = (price.cents / 100).toFixed(2).replace(/\.00$/, '');
        const info = item.querySelector('.product-info');
        if (info) {
            const label = document.createElement('p');
            label.textContent = '$' + amount;
            info.append(label);
            continue;
        }
        item.dataset.price = amount;
        item.dataset.priceId = price.id;
        const label = item.querySelector('.dynamic-price');
        label.hidden = false;
        label.textContent = '$' + amount;
        item.querySelectorAll('button[disabled]').forEach(button => button.disabled = false);
    }
}

document.addEventListener('DOMContentLoaded', () => loadSportPrices().catch(console.warn));

const sportGrid = document.querySelector('.product-grid');
if (sportGrid) showSportShirts(sportGrid);
else showSportShirt(document.querySelector('.product-item'));
