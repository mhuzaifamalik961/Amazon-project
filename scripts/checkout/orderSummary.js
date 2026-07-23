import { cart, removeFromCart, updateDeliveryOption }
  from '../cart.js';

import { products }
  from '../../data/products.js';

import { deliveryoptions }
  from '../../data/deliveryoptions.js';

import { formatCruncy }
  from '../utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

hello();
const today = (dayjs());
const deliveryDate = today.add(7, 'days')
console.log(deliveryDate);
 console.log(deliveryDate.format('d, MMMM, D'));

 export function renderOrderSummary () {
      let cartSummaryHTML = '';

      cart.forEach((cartItem) => {

        const productId = cartItem.productId;

        let matchingItem;

        products.forEach((product) => {

          if (product.id === productId) {
            matchingItem = product;
          }

        });

        const deliveryOptionId = cartItem.deliveryOptionsId;

        let deliveryoption;

        deliveryoptions.forEach ((option) => {
          if (option.id === deliveryOptionId){
            deliveryoption = option;
          }
        });
        const todayDate = dayjs();
        const deliveryDay = todayDate.add(
          deliveryoption.Deliverydays,
          'day'
        ); 
          const dateString = deliveryDay.format(
            'dddd, MMMM D'
          );
        cartSummaryHTML += `
          <div class="cart-item-container 
          js-cart-item-container-${matchingItem.id}">
            <div class="delivery-date">
              Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingItem.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingItem.name}
                </div>

                <div class="product-price">
                  $${formatCruncy ( matchingItem.priceCents)}
                </div>

                <div class="product-quantity">
                  <span>
                    Quantity:
                    <span class="quantity-label">
                      ${cartItem.quantity}
                    </span>
                  </span>

                  <span class="update-quantity-link link-primary">
                    Update
                  </span>

                  <span class="delete-quantity-link link-primary js-delete-link"
                  data-product-id = "${matchingItem.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">

                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
            ${devliveryoptionsHTML(matchingItem, cartItem)}
              </div>
            </div>
          </div>
        `;

      });

      function devliveryoptionsHTML (matchingItem ,cartItem){
      let html = '';

        deliveryoptions.forEach((deliveryoption) => {
        const todayDate = dayjs();
        const deliveryDay = today.add(
          deliveryoption.Deliverydays,
          'day'
        ); 
          const dateString = deliveryDay.format(
            'dddd, MMMM D'
          );
        const priceString =
        deliveryoption.priceCents === 0
          ? 'FREE'
          : `$${formatCruncy(deliveryoption.priceCents)} -`;
        const isChecked = deliveryoption.id === cartItem.deliveryOptionsId;

        html += `<div class="delivery-option js-delivery-option"
                  data-product-id= "${matchingItem.id}"
                  data-delivery-option-id = "${deliveryoption.id}">
                  <input type="radio"
                  ${isChecked ? 'checked' : ''}
                    class="delivery-option-input"
                    name="delivery-option-${matchingItem.id}">

                  <div>
                    <div class="delivery-option-date">
                ${dateString}
                    </div>

                    <div class="delivery-option-price">
                      ${priceString}  Shipping
                    </div>
                  </div>
                </div>`
        });
        return html;
      }
        document.querySelector('.js-order-summary')
        .innerHTML = cartSummaryHTML;

        document.querySelectorAll('.js-delete-link')
        .forEach((link) => {
        link.addEventListener('click',()=> {
          const productId = link.dataset.productId;
          removeFromCart(productId);
          const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );
            container.remove();
        });
      });
      
      document.querySelectorAll('.js-delivery-option')
      .forEach((element) => {
        element.addEventListener('click', () => {
          const {productId, deliveryOptionId} = element.dataset;
          updateDeliveryOption(productId, deliveryOptionId)
                renderOrderSummary();

        });
      });
 }
 
