// filter chip toggles
document.querySelectorAll('.filters').forEach(function(f){
  f.querySelectorAll('.chip').forEach(function(c){
    c.addEventListener('click',function(){
      f.querySelectorAll('.chip').forEach(function(x){x.classList.remove('active');});
      c.classList.add('active');
    });
  });
});
// modal helpers
function openModal(id){var m=document.getElementById(id);if(m)m.classList.add('open');}
function closeModal(id){var m=document.getElementById(id);if(m)m.classList.remove('open');}
document.querySelectorAll('.modal-bg').forEach(function(m){
  m.addEventListener('click',function(e){if(e.target===m)m.classList.remove('open');});
});
