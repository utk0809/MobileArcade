import { ServerGame } from '../../types/types';
import { RocketcrabMode } from '../../types/enums';

// Helper function to generate a simple, random 4-character room code
const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
};

// --- BASE URL: YOUR SECURE GAME LINK ---
// Assuming the entry file is index.html within the repository root.
const GAME_BASE_URL = 'https://utk0809.github.io/Isometric-game-/index.html';
// ---------------------------------------

const isometricGameConfig = {
    // 1. UNIQUE ID (lowercase, no spaces, follows "gamename-andNumber")
    id: 'isometric_game_02', 
    
    // 2. DISPLAY NAME
    name: 'Isometric Game 02', 
    
    // 3. SHORT DESCRIPTION
    description: 'An interactive isometric web game. Ready for party play!',

    // 4. CATEGORY (defaulting to 'easy' for quick setup)
    category: ['easy'], 
    
    // 5. DISPLAY MODE
    showOn: [RocketcrabMode.MAIN], 
    
    // 6. DIRECT LINK
    displayUrlText: 'Play Game Directly', 
    displayUrlHref: GAME_BASE_URL, 
    
    // 7. THE LAUNCHER LOGIC
    connectToGame: async () => {
        const roomCode = generateRoomCode();

        return {
            player: {
                url: GAME_BASE_URL,
                // Pass the room code via URL query parameter for game joining
                customQueryParams: { roomCode },
            },
            
            host: {
                url: GAME_BASE_URL,
                customQueryParams: { roomCode },
            }
        };
    },
};

export default isometricGameConfig as ServerGame;