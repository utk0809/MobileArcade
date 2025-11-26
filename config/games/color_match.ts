import { ServerGame } from '../../types/types';
import { RocketcrabMode } from '../../types/enums';

// Helper function to generate a simple, random 4-character room code
const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
};

const colorMatch: ServerGame = {
    // Unique ID for your game
    id: 'color_match',
    
    // Display name shown on the Rocketcrab front page
    name: 'Color Match Challenge',
    
    // Short description
    description: 'A quick reaction game: match the text color to the word!',

    // --- UPDATED: CATEGORY PROPERTY ---
    // Now using 'easy' as the category ID.
    category: ['easy'], 
    // ------------------------------------

    // This tells Rocketcrab in which modes to display the game.
    showOn: [RocketcrabMode.MAIN], 
    
    displayUrlText: 'Play Directly', 
    displayUrlHref: 'http://localhost:3000/color_match_game.html', 

    // The main function that Rocketcrab calls to create a new game room.
    connectToGame: async () => {
        // 1. Generate a unique room code
        const roomCode = generateRoomCode();
        
        // 2. Define the base URL for the game.
        const baseURL = 'http://localhost:3000/color_match_game.html';

        return {
            player: {
                url: baseURL,
                customQueryParams: { roomCode },
            },
            
            host: {
                url: baseURL,
                customQueryParams: { roomCode },
            }
        };
    },
};

export default colorMatch;