const WA_NUMBER='201122189853';
const menuButton=document.querySelector('.menu-btn');
const mobileMenu=document.querySelector('.mobile-menu');

menuButton?.addEventListener('click',()=>{
  const open=mobileMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
});

mobileMenu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  mobileMenu.classList.remove('open');
  menuButton?.setAttribute('aria-expanded','false');
}));

function openModal(id){
  const modal=document.getElementById(id);
  if(modal){modal.classList.add('open');document.body.style.overflow='hidden';}
}

function closeModal(modal){
  modal.classList.remove('open');
  if(!document.querySelector('.modal-backdrop.open'))document.body.style.overflow='';
}

document.querySelectorAll('.modal-backdrop').forEach(modal=>{
  modal.addEventListener('click',event=>{if(event.target===modal)closeModal(modal)});
  modal.querySelector('.modal-close')?.addEventListener('click',()=>closeModal(modal));
});

document.addEventListener('keydown',event=>{
  if(event.key==='Escape')document.querySelectorAll('.modal-backdrop.open').forEach(closeModal);
});

document.querySelectorAll('[data-service]').forEach(button=>button.addEventListener('click',()=>{
  const service=button.dataset.service;
  const price=button.dataset.price;
  const title=`${service} — ${price}`;
  document.getElementById('modal-title').textContent=title;
  document.getElementById('modal-description').textContent='Cuéntanos qué necesitas por WhatsApp para confirmar disponibilidad, condiciones y el siguiente paso.';
  document.getElementById('modal-whatsapp').href=`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hola, quiero información sobre: ${title}`)}`;
  openModal('service-modal');
}));

const legalText={
  terms:['Términos de servicio','Puente ES-EG ofrece servicios digitales, educativos, de traducción no jurada, investigación de tarifas, apoyo de check-in y consultoría remota sujetos a confirmación previa.'],
  refund:['Política de reembolso','Los reembolsos se evalúan antes de iniciar el servicio solicitado. Las condiciones específicas se confirman por escrito antes de contratar.'],
  privacy:['Política de privacidad','Los datos compartidos se usan únicamente para coordinar sesiones, entregas y soporte. No vendemos datos personales ni los compartimos con fines publicitarios.']
};

document.querySelectorAll('[data-legal]').forEach(button=>button.addEventListener('click',()=>{
  const [title,text]=legalText[button.dataset.legal];
  document.getElementById('legal-title').textContent=title;
  document.getElementById('legal-content').textContent=text;
  openModal('legal-modal');
}));
