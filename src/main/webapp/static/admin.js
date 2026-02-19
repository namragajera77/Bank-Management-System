async function fetchCustomers(q){
  const url = q ? `/api/admin/customers?q=${encodeURIComponent(q)}` : '/api/admin/customers';
  const res = await fetch(url, {credentials:'same-origin'});
  if(!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

function renderCustomers(list){
  const tbody = document.getElementById('customersBody');
  tbody.innerHTML='';
  if(!list || list.length===0){
    tbody.innerHTML='<tr><td colspan="5">No customers found</td></tr>';
    return;
  }
  list.forEach(c => {
    const tr = document.createElement('tr');
    const accounts = (c.accounts || []).map(a => `${a.accountNumber} ($${a.balance})`).join('<br/>');
    tr.innerHTML = `
      <td>${escapeHtml(c.name||'')}</td>
      <td>${escapeHtml(c.email||'')}</td>
      <td>${escapeHtml(c.phone||'')}</td>
      <td>${accounts}</td>
      <td><button class="btn small" data-id="${c.id}" onclick="deleteCustomer(${c.id})">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function escapeHtml(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');}

async function load(){
  try{
    const list = await fetchCustomers();
    renderCustomers(list);
  }catch(e){
    console.error(e);
    alert('Failed to load customers');
  }
}

async function doSearch(){
  const q = document.getElementById('searchInput').value.trim();
  try{
    const list = await fetchCustomers(q);
    renderCustomers(list);
  }catch(e){alert('Search failed')}
}

async function deleteCustomer(id){
  if(!confirm('Delete this customer and all related data?')) return;
  try{
    const res = await fetch(`/api/admin/customers/${id}`,{method:'DELETE',credentials:'same-origin'});
    if(!res.ok) throw new Error('delete failed');
    await load();
  }catch(e){console.error(e);alert('Delete failed')}
}

document.getElementById('searchBtn')?.addEventListener('click',doSearch);
document.getElementById('refreshBtn')?.addEventListener('click',load);
window.addEventListener('load',load);
