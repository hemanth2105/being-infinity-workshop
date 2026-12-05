const b = document.querySelector(".b");

b.onclicklistner = function () {
  document.querySelector(".h1").innerHTML = "<h1>Hello, there!</h1>";
  document.querySelector(".h1").style.color = "blue";
};
