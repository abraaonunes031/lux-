async function loadPix(){
  try {
    const r = await fetch('/api/pix');
    const j = await r.json();
    const c = document.getElementById('pix-display');
    if (j.pix) {
      c.innerHTML = '<h3>Pagamento PIX</h3><p>Chave: ' + j.pix.pix_key + ' (' + j.pix.pix_type + ')<br>' + (j.pix.display_name ? 'Nome: '+j.pix.display_name+'<br>': '') + '</p>';
    } else {
      c.innerHTML = '<p>PIX não configurado.</p>';
    }
  } catch (e) {
    console.error(e);
  }
}
loadPix();
