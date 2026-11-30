// PUBLIC STOCK ONLY. Do not expose wholesale prices or the source spreadsheet to browsers.
// Paste your deployed Google Apps Script /exec URL below to activate live stock.
const KW_STOCK_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzAxe8GlKflLHp0zXQbu_TVCKepZs3jXxcpn4yRMulcve1Wrkko-eE7oBJePlDyNQwm1w/exec';
const stockState={rows:{},loaded:false,updated:null,error:false};
function normalizeStockSku(s){return String(s||'').trim().toUpperCase();}
function stockLabel(sku){
 if(!stockState.loaded)return 'Live stock unavailable';
 let v=stockState.rows[normalizeStockSku(sku)];
 if(v===undefined)return 'Contact sales';
 if(v===null)return 'Contact sales';
 return Number(v).toLocaleString('en-CA');
}
function refreshStockText(){
 document.querySelectorAll('[data-stock-sku]').forEach(el=>{
  const label=stockLabel(el.dataset.stockSku);
  if(el.textContent!==label)el.textContent=label;
 });
 let stamp=document.querySelector('#stockUpdated');if(stamp)stamp.textContent=stockState.loaded?'Live Google Sheets stock · updated '+new Date(stockState.updated).toLocaleString('en-CA'):'Live stock is not connected yet. Contact sales for availability.';
}
function kwStockCallback(payload){
 if(!payload||!payload.stock||typeof payload.stock!=='object')return;
 stockState.rows=payload.stock;stockState.loaded=true;stockState.error=false;stockState.updated=payload.updated||new Date().toISOString();refreshStockText();
}
function fetchStock(){
 if(!KW_STOCK_ENDPOINT)return;
 document.querySelectorAll('script[data-kw-stock]').forEach(el=>el.remove());
 let script=document.createElement('script');script.async=true;script.dataset.kwStock='1';
 script.src=KW_STOCK_ENDPOINT+(KW_STOCK_ENDPOINT.includes('?')?'&':'?')+'callback=kwStockCallback&t='+Date.now();
 script.onerror=()=>{stockState.error=true;stockState.loaded=false;refreshStockText();script.remove()};document.head.appendChild(script);
 script.onload=()=>script.remove();
}
window.kwStockCallback=kwStockCallback;
fetchStock();
// Poll while the page is open. Values are displayed only when a fresh connection succeeds.
setInterval(fetchStock,60000);
