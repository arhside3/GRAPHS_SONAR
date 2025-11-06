const gridContainer = document.querySelector('.chart-grid');
for (let i = 0; i < 100; i++) {
    const gridLine = document.createElement('div');
    gridLine.classList.add('grid-line');
    gridContainer.appendChild(gridLine);
}

const chartContent = document.querySelector('.chart-content');
const pointTypes = ['c', 't', 'p', 'b'];