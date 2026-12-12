const ftime = document.getElementById('ftime');
const stime = document.getElementById('stime');
const time = document.getElementById('time');
const containers = {
    soup:  document.getElementById('selected-soup'),
    dish:  document.getElementById('selected-dish'),
    drink: document.getElementById('selected-drink')
};
const selects = {
    soup:  document.getElementById('select-soup'),
    dish:  document.getElementById('select-dish'),
    drink: document.getElementById('select-drink')
};

function update() {
    time.disabled = ftime.checked;
    time.required = !ftime.checked;
}


function createcard(item, index) {
    return `
        <div class="card">
            <img src="${item.image}" alt="${item.name}">
            <p>${item.price}p</p>
            <p>${item.name}</p>
            <p class="price">${item.count}</p>
            <button id="${index + 1}" data-keyword="${item.keyword}" data-category="${item.category}">Добавить</button>
        </div>
    `;
}

function createselect(item) {
    return `
		<option value="${item.keyword}">${item.name} ${item.price}Р</option>
    `;
}
menu.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
menu.forEach((item, index) => {
    const container = containers[item.category];
    container.insertAdjacentHTML('beforeend', createcard(item, index));
    const select = selects[item.category];
    select.insertAdjacentHTML('beforeend', createselect(item));
});

document.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-keyword]');
    if (!btn) return;
    const { keyword, category } = btn.dataset;
    const select = selects[category];
    if (!select) return;
    select.value = keyword;
});

ftime.addEventListener('change', update);
stime.addEventListener('change', update);
update();
