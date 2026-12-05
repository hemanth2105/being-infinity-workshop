const b = document.querySelector(".b");

b.addEventListener("click", function () {
  document.querySelector(".h1").textContent = "Hello, there!";

  document.querySelector(".h1").style.color = "blue";
});
