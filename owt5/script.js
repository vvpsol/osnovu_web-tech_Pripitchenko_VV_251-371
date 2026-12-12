const ftime = document.getElementById('ftime');
const stime = document.getElementById('stime');
const time = document.getElementById('time');
const containers = {
    soup:  document.getElementById('selected-soup'),
    dish:  document.getElementById('selected-dish'),
    drink: document.getElementById('selected-drink'),
    desert: document.getElementById('selected-desert'),
    salat: document.getElementById('selected-salat')
};
const selects = {
    soup:  document.getElementById('select-soup'),
    dish:  document.getElementById('select-dish'),
    drink: document.getElementById('select-drink'),
    desert:  document.getElementById('select-desert'),
    salat: document.getElementById('select-salat')
};
const sel = {
    soup:  document.getElementById('sel-soup'),
    dish:  document.getElementById('sel-dish'),
    drink: document.getElementById('sel-drink'),
    desert: document.getElementById('sel-desert'),
    salat: document.getElementById('sel-salat')
};

function update() {
    time.disabled = ftime.checked;
    time.required = !ftime.checked;
}

function createcard(item, index) {
    return `
        <div class="card" data-kind="${item.kind}">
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
	if (sel[item.category].value==""){
		const container = containers[item.category];
		container.insertAdjacentHTML('beforeend', createcard(item, index));
		const select = selects[item.category];
		select.insertAdjacentHTML('beforeend', createselect(item));
	} else {
		if (sel[item.category].value==item.kind){
			const container = containers[item.category];
			container.insertAdjacentHTML('beforeend', createcard(item, index));
			const select = selects[item.category];
			select.insertAdjacentHTML('beforeend', createselect(item));
		}
	}
});
document.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-keyword]');
    if (!btn) return;
    const { keyword, category } = btn.dataset;
    const select = selects[category];
    if (!select) return;
    select.value = keyword;
});

document.getElementById("menu_section").addEventListener('change', function (event) {
	if (event.target.matches('select')) {
		containers.soup.innerHTML   = '';
		containers.dish.innerHTML   = '';
		containers.drink.innerHTML  = '';
		containers.desert.innerHTML = '';
		containers.salat.innerHTML  = '';
		menu.forEach((item, index) => {
			if (sel[item.category].value==""){
				const container = containers[item.category];
				container.insertAdjacentHTML('beforeend', createcard(item, index));
				console.warn(index);
			} else {
				if (sel[item.category].value==item.kind){
					const container = containers[item.category];
					container.insertAdjacentHTML('beforeend', createcard(item, index));
				}
			}
		});
	}
});

ftime.addEventListener('change', update);
stime.addEventListener('change', update);
update();
