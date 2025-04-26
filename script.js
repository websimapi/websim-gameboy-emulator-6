// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Additional button mappings (optional)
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
    
    // Additional options (optional)
    window.EJS_volume = 0.5; // Default volume level (0-1)
    window.EJS_startOnLoaded = true; // Start the emulator when the page is loaded

    // Display a message about ROMs
    console.log('Remember: You need to provide your own GameBoy ROM files for legal reasons.');
});