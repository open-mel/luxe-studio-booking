import { services } from "./services.js";
import { getAvailableSlots, calculateTotal } from "./booking.js";

const serviceList = document.querySelector("#services");
const slotList = document.querySelector("#slots");
const summary = document.querySelector("#summary");

let selected = [];

function renderServices() {
  serviceList.innerHTML = services
    .map(
      (s) => `<label class="service">
        <input type="checkbox" value="${s.id}" />
        <span class="name">${s.name}</span>
        <span class="meta">${s.minutes} min · $${s.price}</span>
      </label>`
    )
    .join("");
}

function renderSlots() {
  if (selected.length === 0) {
    slotList.innerHTML = "<p class='hint'>Choose a service to see times.</p>";
    return;
  }
  const slots = getAvailableSlots(selected[0]);
  slotList.innerHTML = slots.map((t) => `<button class="slot">${t}</button>`).join("");
}

function renderSummary() {
  const { subtotal, discount, total } = calculateTotal(selected);
  summary.innerHTML = `
    <div><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
    <div><span>Discount</span><span>−$${discount.toFixed(2)}</span></div>
    <div class="total"><span>Total</span><span>$${total.toFixed(2)}</span></div>`;
}

serviceList.addEventListener("change", (e) => {
  selected = [...serviceList.querySelectorAll("input:checked")].map((i) => i.value);
  renderSlots();
  renderSummary();
});

renderServices();
renderSlots();
renderSummary();
