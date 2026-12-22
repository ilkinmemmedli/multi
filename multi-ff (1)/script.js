const form = document.getElementById("form");
const empty = document.getElementById("empty");
const result = document.getElementById("result");

function money(number) {
  return number.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP"
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();
  const amount = Number(document.getElementById("amount").value);
  const years = Number(document.getElementById("term").value);
  const rate = Number(document.getElementById("rate").value) / 100 / 12;
  const months = years * 12;
  const type = document.querySelector('input[name="type"]:checked').value;
  let monthly;

  if (type === "interest") {
    monthly = amount * rate;
  } else if (rate === 0) {
    monthly = amount / months;
  } else {
    monthly = amount * rate / (1 - Math.pow(1 + rate, -months));
  }

  let total = monthly * months;
  if (type === "interest") {
    total = total + amount;
  }
  document.getElementById("monthly").textContent = money(monthly);
  document.getElementById("total").textContent = money(total);
  empty.hidden = true;
  result.hidden = false;
});

document.getElementById("clear").addEventListener("click", function() {
  form.reset();
  empty.hidden = false;
  result.hidden = true;
});
