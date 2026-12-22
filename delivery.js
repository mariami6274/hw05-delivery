// delivery.js - ითვლის მიტანის საფასურს და შეკვეთის საბოლოო თანხას.
// Rules:
// 1. წევრისთვის, ან 50 ლარის და მეტი შეკვეთისთვის, მიტანა უფასოა.
// 2. სხვა შემთხვევაში: 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.
// 3. თუ მანძილი 10 კმ-ზე მეტია, ემატება კიდევ 2 ლარი.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = true;

// გამოთვლა: მიტანის საფასური 
const baseFee = 3;
const distanceFee = distanceKm * 0.5;
let deliveryFee = baseFee + distanceFee;

//  გადაწყვეტილება: უფასო მიტანა თუ არა 
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else if (distanceKm > 10) {
  deliveryFee = deliveryFee + 2;
}

// შედეგი

const finalTotal = orderTotal + deliveryFee;
console.log(`შეკვეთა ${orderTotal} ლ, მანძილი ${distanceKm} კმ, წევრი: ${isMember ? "კი" : "არა"}, მიტანა ${deliveryFee} ლ, სულ გადასახდელი ${finalTotal} ლ.`);