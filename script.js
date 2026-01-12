let num = 0;

let value = document.getElementById("value");
let plus = document.getElementById("plus");
let minus = document.getElementById("minus");
let reset = document.getElementById("reset");

plus.onclick = function () {
  num++;
  value.innerText = num;
};

minus.onclick = function () {
  num--;
  value.innerText = num;
};

reset.onclick = function () {
  num = 0;
  value.innerText = num;
};
