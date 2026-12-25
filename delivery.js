
 // delivery.js - პროგრამა ითვლის შეკვეთის მიტანის საფასურს.
// Rules: წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის მიტანა უფასოა.
// სხვა შემთხვევაში მიტანა ღირს 3 ლარი + 0.5 ლარი თითო კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const deliveryFee = 3 + (0.5 * distanceKm);

// decision
let isFreeDelivery;

if (isMember === true || orderTotal >= 50) {
  isFreeDelivery = true;
} else {
  isFreeDelivery = false;
}

// result
if (isFreeDelivery) {
  console.log(`შეკვეთის თანხაა ${orderTotal} ლარი. მიტანა უფასოა!`);
} else {
  console.log(`შეკვეთის თანხაა ${orderTotal} ლარი. მიტანის საფასურია ${deliveryFee} ლარი.`);
}
