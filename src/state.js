export function makeInitialState() {
  return {
    promoDaysLeft: 0,
    day: 1,
    cashCents: 2500, // $25.00
    cleanliness: 60,

    inventory: {
      coffee: 5,
      bagel: 5,
      tea: 5
    },

    prices: {
      coffee: 300, // cents
      bagel: 250,
      tea: 275
    },

    orderedToday: false,

    gameOver: false,

    lastReport: null,
    log: ["Welcome to your new shop!"]
    
  };
}

