<<<<<<< HEAD
let btn = document.getElementById("btn");
let ck = document.getElementById("check");
let custom = document.getElementById("custom");
let body = document.getElementsByTagName("body")[0];
// let
ck.addEventListener("change", function () {
  if (ck.checked) {
    body.setAttribute("data", "dark");
    custom.style.marginLeft = "16px";
    ck.style.marginLeft = "18px";
    document.getElementById("logo").src = "imags/Logo2.png";
    document.getElementById("Copyright").src = "imags/Copyright Info2.png";
  }
  if (!ck.checked) {
    custom.style.marginLeft = "0px";
    ck.style.marginLeft = "0px";
    document.getElementById("logo").src = "imags/Logo.png";
    document.getElementById("Copyright").src = "imags/Copyright Info.png";

    body.setAttribute("data", "");
  }
});
// end custom//
let ul = document.getElementById("ul");
let bar = document.getElementById("bar");
bar.addEventListener("change", function () {
  if (bar.checked) {
    ul.style.display = "block";
  }
  if (!bar.checked) {
    ul.style.display = "none";
  }
});
=======
let btn = document.getElementById("btn");
let ck = document.getElementById("check");
let custom = document.getElementById("custom");
let body = document.getElementsByTagName("body")[0];
// let
ck.addEventListener("change", function () {
  if (ck.checked) {
    body.setAttribute("data", "dark");
    custom.style.marginLeft = "16px";
    ck.style.marginLeft = "18px";
    document.getElementById("logo").src = "imags/Logo2.png";
    document.getElementById("Copyright").src = "imags/Copyright Info2.png";
  }
  if (!ck.checked) {
    custom.style.marginLeft = "0px";
    ck.style.marginLeft = "0px";
    document.getElementById("logo").src = "imags/Logo.png";
    document.getElementById("Copyright").src = "imags/Copyright Info.png";

    body.setAttribute("data", "");
  }
});
// end custom//
let ul = document.getElementById("ul");
let bar = document.getElementById("bar");
bar.addEventListener("change", function () {
  if (bar.checked) {
    ul.style.display = "block";
  }
  if (!bar.checked) {
    ul.style.display = "none";
  }
});
>>>>>>> ccdec65 (Initial commit from local machine)
