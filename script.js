document.getElementById('year').textContent=new Date().getFullYear();

const observer=new IntersectionObserver((entries)=>{
  for(const entry of entries){
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
},{threshold:.12});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelectorAll('a.disabled-link').forEach(link=>{
  link.addEventListener('click',event=>event.preventDefault());
});