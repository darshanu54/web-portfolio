(function(){
  var b=document.getElementById("check");if(!b)return;
  b.addEventListener("click",function(){
    var age=parseInt(document.getElementById("age").value,10);
    var nation=document.getElementById("nation").value;
    var out=document.getElementById("vote-out");
    if(isNaN(age)||age<0||age>120){out.textContent="Enter a valid age.";return;}
    if(nation!=="Indian"){out.textContent="Voting needs Indian nationality.";return;}
    out.textContent=age>=18?"Eligible to vote.":"Not eligible yet: "+(18-age)+" year(s) to go.";
  });
})();
