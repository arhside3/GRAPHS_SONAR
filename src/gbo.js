const gridContainer = document.getElementById('gridContainer');
    let animationEnabled = false;
    let animationInterval;
    
    function generateGrid() {
        gridContainer.innerHTML = '';
        
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        
        const pointsHorizontal = 13;
        const pointsVertical = 7;
        
        const horizontalSpacing = screenWidth / (pointsHorizontal + 1);
        const verticalSpacing = screenHeight / (pointsVertical + 1);
        
        for (let row = 1; row <= pointsVertical; row++) {
            for (let col = 1; col <= pointsHorizontal; col++) {
                const point = document.createElement('div');
                point.className = 'point';
                
                const x = col * horizontalSpacing;
                const y = row * verticalSpacing;
                
                point.style.left = `${x}px`;
                point.style.top = `${y}px`;
                
                gridContainer.appendChild(point);
            }
        }
    }

    window.addEventListener('load', generateGrid);        
    window.addEventListener('resize', generateGrid);