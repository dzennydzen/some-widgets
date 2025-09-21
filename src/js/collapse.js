const btn = document.querySelector('.collapse_btn');
const widget = document.querySelector('.widget-1_container .widget_block')

console.log('Button found:', btn);
console.log('Widget found:', widget);

btn.addEventListener('click', (e) => {
    console.log('Button clicked!');
    widget.classList.toggle('collapse_text-open');
    console.log('Current classes:', widget.classList);
})