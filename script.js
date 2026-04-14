const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

const elementContainer = document.querySelector("#element-container");
const elements = document.querySelectorAll("#element");
const imgDiv = document.querySelector("#img-block");

elementContainer.addEventListener('mouseenter', () => {
    imgDiv.style.display = 'block';
})
elementContainer.addEventListener('mouseleave', () => {
    imgDiv.style.display = 'none';
});

elements.forEach((e) => {
    const img = e.getAttribute('data-img');
    e.addEventListener('mouseenter', () => {
        imgDiv.style.backgroundImage = `url(${img})`;
    })
})