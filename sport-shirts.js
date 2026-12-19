// Set each USD price here and map the matching slug in stripe-config.json's priceLookup.
const sportShirts = [
    { id: 'sport-1', name: 'Sport 1', front: 'sport1front.png', back: 'sport1back.png', price: null },
    { id: 'sport-2', name: 'Sport 2', front: 'Sport_front.png', back: 'sport2back.png', price: null },
    { id: 'sport-3', name: 'Sport 3', front: 'Sport_front.png', back: 'sport3back.png', price: null },
    { id: 'sport-4', name: 'Sport 4', front: 'Sport_front.png', back: 'sport4back.png', price: null },
    { id: 'sport-5', name: 'Sport 5', front: 'Sport_front.png', back: 'sport5back.png', price: null },
    { id: 'sport-6', name: 'Sport 6', front: 'sport6front.png', back: 'sport6back.png', price: null },
    { id: 'xolo-sport', name: 'Xolo Sport', front: 'xolosportfront.png', price: null }
];

function showSportShirts(grid) {
    for (const shirt of sportShirts) {
        const card = document.createElement('div');
        card.className = 'product-item';
        card.innerHTML = `
            <a href="sport-shirt.html?shirt=${shirt.id}">
                <img src="${shirt.back || shirt.front}" alt="${shirt.name} Shirt">
                <div class="product-info">
                    <p>${shirt.name} Shirt</p>
                    ${shirt.price ? '<p>$' + shirt.price + '</p>' : ''}
                </div>
            </a>`;
        grid.append(card);
    }
}

async function showSportShirt(item) {
    const id = new URLSearchParams(location.search).get('shirt');
    const shirt = sportShirts.find(entry => entry.id === id);
    if (!shirt) {
        location.replace('/sport');
        return;
    }

    item.dataset.product = shirt.id;
    const name = shirt.name + ' Shirt';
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

    if (!Number.isFinite(shirt.price) || shirt.price <= 0) return;
    await loadStripeConfig();
    const priceId = stripeSettings.priceLookup[shirt.id];
    if (!/^price_[a-zA-Z0-9]+$/.test(priceId) || priceId.includes('REPLACE')) return;
    item.querySelector('.dynamic-price').hidden = false;
    item.dataset.price = shirt.price;
    item.dataset.priceId = priceId;
    item.querySelector('.dynamic-price').textContent = '$' + shirt.price;
    item.querySelectorAll('button[disabled]').forEach(button => button.disabled = false);
}

const sportGrid = document.querySelector('.product-grid');
if (sportGrid) showSportShirts(sportGrid);
else showSportShirt(document.querySelector('.product-item'));
