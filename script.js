// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // EmulatorJS configuration
    EJS_player = '#game';
    EJS_core = 'gb'; // For GameBoy (use 'gba' for GameBoy Advance)
    
    // Path to where the emulator files are hosted
    EJS_pathtodata = 'https://cdn.jsdelivr.net/npm/emulatorjs@1.2.1/data/';
    
    // Game ROM URL - users will need to provide their own ROM
    // EJS_gameUrl = 'path/to/your/rom.gb'; // Uncomment and set your ROM path
    
    // You can also use this to enable a file selector
    EJS_gameUrl = '';  // Empty means user will be prompted to select a file
    
    // Button mappings (optional)
    EJS_Buttons = {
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
    EJS_volume = 0.5; // Default volume level (0-1)
    EJS_startOnLoaded = true; // Start the emulator when the page is loaded

    // Display a message about ROMs
    console.log('Remember: You need to provide your own GameBoy ROM files for legal reasons.');
});

