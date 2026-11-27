(function(){
"use strict";
var BP=768;
var root=document.documentElement;
root.classList.remove("no-js");
var toggle=document.getElementById("menu-toggle");
var menu=document.getElementById("mobile-menu");
function setMenu(open){
  if(!toggle||!menu){return;}
  menu.classList.toggle("open",open);
  toggle.setAttribute("aria-expanded",open?"true":"false");
  toggle.setAttribute("aria-label",open?"Close menu":"Open menu");
  root.style.overflow=open?"hidden":"";
}
if(toggle&&menu){
  toggle.addEventListener("click",function(){setMenu(!menu.classList.contains("open"));});
  menu.addEventListener("click",function(e){if(e.target.closest("a")){setMenu(false);}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){setMenu(false);}});
  window.addEventListener("resize",function(){if(window.innerWidth>BP){setMenu(false);}});
}
var items=document.querySelectorAll(".faq-item");
function sizeOpen(){
  items.forEach(function(it){
    if(it.classList.contains("open")){
      var a=it.querySelector(".faq-a");
      a.style.maxHeight=a.scrollHeight+"px";
    }
  });
}
items.forEach(function(it){
  var q=it.querySelector(".faq-q");
  var a=it.querySelector(".faq-a");
  q.addEventListener("click",function(){
    var open=it.classList.toggle("open");
    q.setAttribute("aria-expanded",open?"true":"false");
    a.style.maxHeight=open?a.scrollHeight+"px":"0px";
  });
});
window.addEventListener("resize",sizeOpen);
var fc=document.getElementById("floatcall");
var foot=document.getElementById("site-footer");
var mapsec=document.getElementById("coverage-map");
if(fc&&"IntersectionObserver" in window){
  var seen=0;
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){seen++;}else{seen=Math.max(0,seen-1);}
    });
    fc.classList.toggle("hide",seen>0);
  });
  if(foot){io.observe(foot);}
  if(mapsec){io.observe(mapsec);}
}
})();
