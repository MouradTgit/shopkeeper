import { PRODUCTS } from "./products.js";

export function simulateDay(state, event) {
  let revenue = 0;
  let dayMultiplier = 1;

  const roll = Math.random();

    if (roll < 0.10) {
    dayMultiplier = 0.70;
    state.log.push("Terrible day — almost no customers.");
  } 
  else if (roll < 0.30) {
    dayMultiplier = 0.85;
    state.log.push("Slow day — fewer customers than usual.");
  } 
  else if (roll < 0.85) {
    dayMultiplier = 1.00;
    state.log.push("Normal day.");
  } 
  else {
    dayMultiplier = 1.25;
    state.log.push("Great day — huge lunch rush!");
  }


  for (const p of PRODUCTS){
    let demand = p.baseDemand;
    demand *= dayMultiplier


    if (state.cleanliness < 40) {
      demand*= 0.85;
    } else if (state.cleanliness > 70) {
      demand *= 1.15;
    }
  
    if (state.promoDaysLeft > 0) {
      demand *= 1.25; // +25%
    }

    let sold = Math.floor(demand);

    sold = Math.min(sold, state.inventory[p.id]);
    sold = Math.max(0, sold);

    state.inventory[p.id] -= sold;

    revenue += sold * state.prices[p.id];
  }

  state.cashCents += revenue;
}



  