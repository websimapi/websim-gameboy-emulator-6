// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get file input element
    const romInput = document.getElementById('rom-file');
    const fileNameDisplay = document.getElementById('file-name');
    
    // Set up emulator configurations
    window.EJS_Buttons = {
        a: {
            a: 'KeyZ',
            b: 'KeyX',
            select: 'ShiftLeft',
            start: 'Enter',
            up: 'ArrowUp',
            down: 'ArrowDown',
            left: 'ArrowLeft',
            right: 'ArrowRight'
        }
    };
    
    window.EJS_volume = 0.5;
    window.EJS_saveState = true;
    window.EJS_loadState = true;
    window.EJS_onSaveState = function() {
        console.log('State saved successfully');
    };
    window.EJS_onLoadState = function() {
        console.log('State loaded successfully');
    };
    window.EJS_onGameStart = function() {
        console.log('Game started successfully');
    };

    // Handle ROM file selection
    romInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        fileNameDisplay.textContent = file.name;
        
        // Create a URL for the ROM file
        const fileURL = URL.createObjectURL(file);
        window.EJS_gameUrl = fileURL;
        
        // Start the emulator with the selected ROM
        if (typeof EJS_emulator !== 'undefined') {
            // If emulator is already initialized, restart with new ROM
            EJS_emulator.restart(fileURL);
        } else {
            // Otherwise, load the emulator
            const loaderScript = document.createElement('script');
            loaderScript.src = window.EJS_pathtodata + 'loader.js';
            document.body.appendChild(loaderScript);
        }
        
        console.log('ROM file loaded: ' + file.name);
    });
    
    // Display information about needed ROMs
    console.log('Ready to load GameBoy ROM. Please select a .gb or .gbc file to start.');
});