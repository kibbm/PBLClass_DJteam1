
(function(){
  const here = document.body.dataset.page;
  document.querySelectorAll('nav a').forEach(a=>{
    const target = a.getAttribute('href').split('/').pop();
    if((here === 'index' && target === 'index.html') || target.replace('.html','') === here){
      a.setAttribute('aria-current','page');
    }
  });
})();
