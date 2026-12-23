const sizes = [
    { width: 50, height: 40 },
    { width: 100, height: 80 },
    { width: 150, height: 60 },
    { width: 70, height: 120 }
];

const root = document.getElementById('root');


for (let i = 0; i < sizes.length; i++) {
    const box = document.createElement('div');

    box.style.width = sizes[i].width + 'px';
    box.style.height = sizes[i].height + 'px';

    root.appendChild(box);
}