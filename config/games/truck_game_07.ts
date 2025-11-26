import { ServerGame } from '../../types/types';
import { RocketcrabMode } from '../../types/enums';

// Helper function to generate a simple, random 4-character room code
const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
};

// --- BASE URL: YOUR SECURE GAME LINK ---
// Assuming the entry file is index.html within the hosted directory.
const GAME_BASE_URL = 'https://utk0809.github.io/Truck-game/index.html';
// ---------------------------------------

const truckGameConfig = {
    // 1. UNIQUE ID (lowercase, no spaces, follows "gamename-andNumber")
    id: 'truck_game_07', 
    
    // 2. DISPLAY NAME
    name: 'Truck Game ', 
    
    // 3. SHORT DESCRIPTION
    description: 'A vehicle simulation game focused on driving and physics challenges.',

    // 4. CATEGORY 
    // Setting to medium as driving simulations often require focus.
    category: ['medium'], 
    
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

export default truckGameConfig as ServerGame;