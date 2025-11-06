class Dashboard {
    constructor() {
        this.workspace = document.getElementById('workspace');
        this.windows = new Map();
        this.zIndex = 100;
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        this.currentWindow = null;
        
        this.windowPositions = {
            'sonar': { top: '0px', left: '0px' },
            'gbo': { top: '0px', left: '770px' },
            'horiz-sonar': { top: '480px', left: '0px' },
            'depth': { top: '480px', left: '770px' }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadAppStates();
    }
    
    bindEvents() {
        document.querySelectorAll('.app-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const app = e.currentTarget.dataset.app;
                this.toggleApp(app);
            });
        });
        
        document.getElementById('tileLayout').addEventListener('click', () => {
            this.setLayout('tiled');
        });
        
        document.getElementById('cascadeLayout').addEventListener('click', () => {
            this.setLayout('cascaded');
        });
        
        document.getElementById('closeAll').addEventListener('click', () => {
            this.closeAllWindows();
        });
        
        document.addEventListener('mousedown', (e) => this.handleGlobalMouseDown(e));
        document.addEventListener('mousemove', (e) => this.handleGlobalMouseMove(e));
        document.addEventListener('mouseup', () => this.handleGlobalMouseUp());
    }
    
    toggleApp(appName) {
        if (this.windows.has(appName)) {
            this.closeWindow(appName);
        } else {
            this.openWindow(appName);
        }
    }
    
    openWindow(appName) {
        if (this.windows.has(appName)) return;
        
        const template = document.getElementById('windowTemplate');
        const windowClone = template.content.cloneNode(true);
        const appWindow = windowClone.querySelector('.app-window');
        
        const title = appWindow.querySelector('.window-title');
        const frame = appWindow.querySelector('.app-frame');
        
        title.textContent = this.getAppTitle(appName);
        frame.src = `${appName}.html`;
        
        this.positionWindow(appWindow, appName);
        
        this.workspace.appendChild(appWindow);
        
        this.windows.set(appName, appWindow);
        
        this.bindWindowEvents(appWindow, appName);
        
        this.updateAppButton(appName, true);
        
        this.saveAppStates();
    }
    
    closeWindow(appName) {
        const appWindow = this.windows.get(appName);
        if (appWindow) {
            appWindow.remove();
            this.windows.delete(appName);
            this.updateAppButton(appName, false);
            this.saveAppStates();
        }
    }
    
    closeAllWindows() {
        for (const [appName] of this.windows) {
            this.closeWindow(appName);
        }
    }
    
    positionWindow(windowElement, appName) {
        const position = this.windowPositions[appName];
        
        if (position) {
            windowElement.style.top = position.top;
            windowElement.style.left = position.left;
        } else {
            windowElement.style.top = '50px';
            windowElement.style.left = '50px';
        }
        
        windowElement.style.width = '600px';
        windowElement.style.height = '500px';
        windowElement.style.transform = 'scale(0.6)';
        windowElement.style.transformOrigin = 'top left';
        windowElement.style.zIndex = this.zIndex++;
    }
    
    bindWindowEvents(windowElement, appName) {
        const minimizeBtn = windowElement.querySelector('.minimize-btn');
        const maximizeBtn = windowElement.querySelector('.maximize-btn');
        const closeBtn = windowElement.querySelector('.close-btn');
        

        minimizeBtn.addEventListener('click', () => {
            windowElement.classList.toggle('minimized');
        });
        
        maximizeBtn.addEventListener('click', () => {
            windowElement.classList.toggle('maximized');
        });
        
        closeBtn.addEventListener('click', () => {
            this.closeWindow(appName);
        });
    }
    
    setLayout(layout) {
        this.workspace.className = 'workspace';
        if (layout === 'tiled' || layout === 'cascaded') {
            this.workspace.classList.add(layout);
        }
    }
    
    getAppTitle(appName) {
        const titles = {
            'sonar': 'Sonar System',
            'gbo': 'GBO System', 
            'horiz-sonar': 'Horizontal Sonar',
            'depth': 'Depth Analysis'
        };
        return titles[appName] || appName;
    }
    
    updateAppButton(appName, isActive) {
        const button = document.querySelector(`[data-app="${appName}"]`);
        if (button) {
            button.classList.toggle('active', isActive);
        }
    }
    
    saveAppStates() {
        const states = Array.from(this.windows.keys());
        localStorage.setItem('filatovApps', JSON.stringify(states));
    }
    
    loadAppStates() {
        const saved = localStorage.getItem('filatovApps');
        if (saved) {
            const apps = JSON.parse(saved);
            apps.forEach(app => this.openWindow(app));
        }
    }
    
}

document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});