document.addEventListener("DOMContentLoaded", function(){
 const form = document.getElementById("orderForm");
 if(!form) return;
 
 form.addEventListener("submit", function(e){
 e.preventDefault();
   
 const name = document.getElementById("name").value;
 const phone = document.getElementById("phone").value;
 const doctor = document.getElementById("doctor").value;
 const age = document.getElementById("age").value;

 const text = "Yangi navbat - Mehrjon Kids\n" +
 "Ism: " + name + "\n" +
 "Telefon: " + phone + "\n" +
 "Shifokor: " + doctor + "\n" +
 "Bola yoshi: " + age;


 document.getElementById("result").innerText = "Rahmat Navbatingiz qabul qilindi! Tez orada aloqaga chiqamiz!";

 // Telegramga yuborish 
 const url = "https://t.me/Mehrjon_Kids?text=" +encodeURIComponent(text);
 window.open(url, "_blank");
 }
);
}

)