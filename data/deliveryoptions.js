export const deliveryoptions = [{
id : '1',
Deliverydays : '7',
priceCents : 0
},{
    id : '2',
    Deliverydays : '3',
    priceCents : 499
},{
    id : '3',
    Deliverydays : '1',
    priceCents : 999
}];

export function getdeliveryOption(deliveryOptionId) {
  let deliveryoption;

  deliveryoptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryoption = option;
    }
  });

  return deliveryoption || deliveryoptions[0];
}