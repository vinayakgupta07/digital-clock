const clock=document.querySelector('#clock');
const date1=document.querySelector('#date');

  
setInterval(()=>{
      let date =new Date()
    clock.innerHTML=date.toLocaleTimeString();
},1000);
   

  const date2 =new Date()
   date1.innerHTML=date2.toLocaleDateString();
