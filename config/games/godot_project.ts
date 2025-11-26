import { ServerGame } from '../../types/types';
import { RocketcrabMode } from '../../types/enums';

// Helper function to generate a simple, random 4-character room code
const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
};

// --- BASE URL: The permanent, secure GitHub Pages link provided ---
// This uses your public domain, which solves the HTTPS (Secure Context) problem.
const GITHUB_PAGES_BASE_URL = 'https://prasadkankhar10.github.io/game1_mari/index.html';
// -----------------------------------------------------------------

// We define the object and assert the ServerGame type upon export.
const godotProject = {
    // Unique ID for your game
    id: 'godot_mari', 
    
    // Display name shown on the Rocketcrab front page
    name: 'Mario Game ', 
    
    // Short description
    description: 'A multiplayer game created by Prasad, hosted securely on GitHub Pages.',

    // Required category property
    category: ['easy'], 
    
    // Required display property (shows it on the main lobby list)
    showOn: [RocketcrabMode.MAIN], 
    
    // Required properties for the client-side link display
    displayUrlText: 'Play Game Directly', 
    displayUrlHref: GITHUB_PAGES_BASE_URL, 
    
    // The connectToGame function uses the fixed secure URL.
    connectToGame: async () => {
        // 1. Generate a unique room code for this party
        const roomCode = generateRoomCode();

        return {
            player: {
                url: GITHUB_PAGES_BASE_URL, // Permanent secure URL
                // Pass the roomCode, name, and ishost via query params
                customQueryParams: { roomCode },
            },
            
            host: {
                url: GITHUB_PAGES_BASE_URL, // Permanent secure URL
                customQueryParams: { roomCode },
            }
        };
    },
};

// We use a final type assertion here to satisfy the compiler requirements.
export default godotProject as ServerGame;