const form = document.getElementById('item-form');
const itemList = document.getElementById('item-list');
const toggleBtn = document.getElementById('dark-mode-toggle');

const EXPIRY_WARNING_DAYS = 3;

document.addEventListener('DOMContentLoaded', loadItems);

// Dark Mode
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Submit
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('item-name').value;
    const quantity = document.getElementById('item-quantity').value;
    const expiry = document.getElementById('item-expiry').value;

    if(name && quantity && expiry) {
        const item = { name, quantity, expiry };
        addItemToList(item);
        saveItem(item);
        form.reset();
    }
});

// Icons
function getIcon(name) {
    name = name.toLowerCase();
    if(name.includes('milk')) return '🥛';
    if(name.includes('apple')) return '🍎';
    if(name.includes('banana')) return '🍌';
    if(name.includes('broccoli')) return '🥦';
    if(name.includes('egg')) return '🥚';
    if(name.includes('mango')) return '🥭';
    return '🍽️';
}

// Add item
function addItemToList(item) {
    const li = document.createElement('li');

    const today = new Date();
    const expiryDate = new Date(item.expiry);
    const timeDiff = expiryDate - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

    let status = '';
    let badgeClass = '';

    if(daysLeft < 0) {
        li.classList.add('expired');
        status = 'Expired';
        badgeClass = 'expired';
    } else if(daysLeft <= EXPIRY_WARNING_DAYS) {
        li.classList.add('expiring');
        status = 'Expiring';
        badgeClass = 'expiring';
    } else {
        status = 'Fresh';
        badgeClass = 'fresh';
    }

    li.innerHTML = `
        <span class="item-text">
            ${getIcon(item.name)} 
            ${item.name} - ${item.quantity} pcs - ${item.expiry}
            <span class="badge ${badgeClass}">${status}</span>
        </span>
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        removeItem(item);
    });

    itemList.appendChild(li);
}

// Save
function saveItem(item) {
    let items = JSON.parse(localStorage.getItem('fridgeItems')) || [];
    items.push(item);
    localStorage.setItem('fridgeItems', JSON.stringify(items));
}

// Load
function loadItems() {
    let items = JSON.parse(localStorage.getItem('fridgeItems')) || [];
    items.forEach(item => addItemToList(item));
}

// Remove
function removeItem(itemToRemove) {
    let items = JSON.parse(localStorage.getItem('fridgeItems')) || [];
    items = items.filter(item =>
        !(item.name === itemToRemove.name && item.expiry === itemToRemove.expiry)
    );
    localStorage.setItem('fridgeItems', JSON.stringify(items));
}