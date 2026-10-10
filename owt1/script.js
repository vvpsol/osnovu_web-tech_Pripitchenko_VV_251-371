const b1 = document.getElementById('1');
const b2 = document.getElementById('2');
const b3 = document.getElementById('3');
const b4 = document.getElementById('4');
const b5 = document.getElementById('5');
const b6 = document.getElementById('6');
const b7 = document.getElementById('7');
const b8 = document.getElementById('8');
const b9 = document.getElementById('9');
const s1 = document.getElementById('11');
const s2 = document.getElementById('22');
const s3 = document.getElementById('33');

b1.addEventListener('click', function() {
	s1.value = 'суп куриный';
});
b2.addEventListener('click', function() {
	s1.value = 'суп овощной';
});
b3.addEventListener('click', function() {
	s1.value = 'суп томатный';
});
b4.addEventListener('click', function() {
	s2.value = 'картошка';
});
b5.addEventListener('click', function() {
	s2.value = 'котлета';
});
b6.addEventListener('click', function() {
	s2.value = 'рыба';
});
b7.addEventListener('click', function() {
	s3.value = 'чай';
});
b8.addEventListener('click', function() {
	s3.value = 'вишнёвый сок';
});
b9.addEventListener('click', function() {
	s3.value = 'вода';
});



const checkbox = document.getElementById('mtime');
const time = document.getElementById('time');

    function update() {
        if (checkbox.checked) {
            time.disabled = true;
            time.required = false;
        } else {
            time.disabled = false;
            time.required = true;
        }
    }
    document.querySelectorAll('input[name="mtime"]').forEach(radio => {
        radio.addEventListener('change', update);
    });

    update();
