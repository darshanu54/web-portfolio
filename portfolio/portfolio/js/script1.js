(function(){
  var views=["home","about-me","learning","learning-html-css","learning-javascript","learning-node-express","learning-react","assignments","assignments-evaluation-1","assignments-evaluation-2","skills","projects","contact"];
  function show(){
    var h=(location.hash||"").replace("#","");
    if(views.indexOf(h)<0)h="home";
    views.forEach(function(v){document.getElementById(v).classList.toggle("on",v===h)});
    document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+(h.indexOf("learning-")===0?"learning":h.indexOf("assignments-")===0?"assignments":h))});
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange",show);show();
})();
