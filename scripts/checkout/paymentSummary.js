import { cart } from "../cart.js";
import { getProduct } from "../../data/products.js";
import { getdeliveryOption } from "../../data/deliveryoptions.js";
import { formatCruncy } from "../utils/money.js";
import { addOrder } from "../../data/orders.js";

export function renderPaymentSummary() {
  let productPriceCents = 0;
  let shippingPriceCents = 0;

  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    productPriceCents += product.priceCents * cartItem.quantity;

    const deliveryOption = getdeliveryOption(
      cartItem.deliveryOptionId
    );
    shippingPriceCents += deliveryOption.priceCents;
  });

  const totalBeforeTaxCents =
    productPriceCents + shippingPriceCents;

  const taxCents = totalBeforeTaxCents * 0.1;

  const totalCents =
    totalBeforeTaxCents + taxCents;

  const paymentSummaryHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (3):</div>
      <div class="payment-summary-money">
        $${formatCruncy(productPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">
        $${formatCruncy(shippingPriceCents)}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${formatCruncy(totalBeforeTaxCents)}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">
        $${formatCruncy(taxCents)}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">
        $${formatCruncy(totalCents)}
      </div>
    </div>

    <button class="place-order-button button-primary 
    js-place-order">
      Place your order
    </button>
  `;


  document.querySelector(".js-payment-summary").innerHTML =
    paymentSummaryHTML;

    console.log(typeof productPriceCents, productPriceCents);
console.log(typeof shippingPriceCents, shippingPriceCents);
console.log(typeof totalBeforeTaxCents, totalBeforeTaxCents);

 document.querySelector('.js-place-order')
  .addEventListener('click', async () => {
     try{
 const response = await fetch(
      'https://supersimplebackend.dev/orders',
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          cart: cart
        })
      }
    );

    const order = await response.json();
    
   addOrder(order);
     }
     catch (error)
     {
      console.log("unexpected error , please try again later")
      
     }
   window.location.href = 'orders.html'; 
  });
}