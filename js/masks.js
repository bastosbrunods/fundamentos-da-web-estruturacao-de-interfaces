document.addEventListener('input', e => {
  const id = e.target.id;
  let v = e.target.value.replace(/\D/g,'');
  if(id==='cpf') e.target.value = v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})?/,'$1.$2.$3-$4');
  if(id==='tel') e.target.value = v.replace(/(\d{2})(\d{5})(\d{4})?/,'($1) $2-$3');
  if(id==='cep') e.target.value = v.replace(/(\d{5})(\d{3})?/,'$1-$2');
});
