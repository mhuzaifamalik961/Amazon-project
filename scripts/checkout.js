import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from "../data/products.js";
//import'../data/deliveryoptions.js';
//import '../data/Backend.js';
loadProducts(() => {
renderOrderSummary();
renderPaymentSummary();
});
