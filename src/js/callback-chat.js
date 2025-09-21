const circle = document.querySelector('.circle_elem');
const form = document.querySelector('.form_block');
const close_btn = document.querySelector('#close_btn');

circle.addEventListener('click', (e) => {
    e.target.classList.add('scale-disappear');
    form.classList.remove('scale-disappear');
})

close_btn.addEventListener('click', (e) => {
    form.classList.add('scale-disappear');
    circle.classList.remove('scale-disappear');
})