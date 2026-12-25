'use strict';
// Local demonstration only. No payment provider, server, signature verification or
// real checkout exists here. The controls imitate outcomes of future server checks.
const paymentPanel=el('section',undefined,'panel');
paymentPanel.id='payment-demo';paymentPanel.style.marginTop='20px';
$('access').prepend(paymentPanel);
let paymentExample={paid:false,plan:'annual',events:[],order:null,message:'ready'};
const paymentCopy={
  title:['How payment would open access','Ödeme erişimi nasıl açar?'],
  note:['Local simulation — no money moves, no provider is connected and no real webhook is verified. These controls demonstrate the intended behavior.','Yerel simülasyon — para aktarılmaz, ödeme sağlayıcısı bağlı değildir ve gerçek webhook doğrulanmaz. Kontroller planlanan davranışı gösterir.'],
  flow:['Checkout → server verifies payment → record purchase → grant access','Ödeme sayfası → sunucuda ödeme doğrulama → satın alma kaydı → erişim hakkı'],
  plan:['Example purchase','Örnek satın alma'],single:['Single assessment','Tek değerlendirme'],annual:['Annual package','Yıllık paket'],
  invalid:['Try an unverified event','Doğrulanmamış olay dene'],confirm:['Simulate confirmed payment','Onaylı ödeme olayını canlandır'],replay:['Replay the same payment event','Aynı ödeme olayını tekrar gönder'],reset:['Reset payment example','Ödeme örneğini sıfırla'],
  ready:['No confirmed purchase. No credits granted.','Onaylı satın alma yok. Hak tanınmadı.'],
  rejected:['Event rejected: the simulated verification check failed. No purchase or credit was created.','Olay reddedildi: örnek doğrulama kontrolü başarısız. Satın alma veya hak oluşturulmadı.'],
  accepted:['One purchase recorded. One assessment is available now.','Bir satın alma kaydedildi. Bir değerlendirme şu an kullanılabilir.'],
  duplicate:['Duplicate event ignored. The purchase and credits are unchanged.','Yinelenen olay işlenmedi. Satın alma ve hak sayısı değişmedi.'],
  orderDuplicate:['This order was already fulfilled. No extra credit was added.','Bu siparişin hakkı zaten tanımlandı. Ek hak verilmedi.'],
  order:['Recorded purchases','Kayıtlı satın alma'],credit:['Credits available immediately','Hemen kullanılabilen hak'],held:['Additional credit after six months','Altı ay sonra açılacak ek hak'],
  production:['In the real application, the provider would send the event to a backend. The backend must verify the signature and payment details, then record the event and grant credits in one database transaction. A unique event and order record would prevent duplicate grants. The browser could not approve its own payment.','Gerçek uygulamada sağlayıcı olayı sunucuya gönderir. Sunucu imzayı ve ödeme ayrıntılarını doğrular; olayı ve kullanım haklarını tek veritabanı işlemiyle kaydeder. Tekil olay ve sipariş kayıtları tekrar hak verilmesini önler. Tarayıcı kendi ödemesini onaylayamaz.'],
  scope:['This example does not restrict the assessment tab. Refunds, disputes and actual access enforcement belong to the server implementation.','Bu örnek anket sekmesine erişimi kısıtlamaz. İade, itiraz ve gerçek erişim denetimi sunucuda geliştirilecektir.']
};
const payText=key=>paymentCopy[key][tr?1:0];
function applyPaymentExample(event){
  if(!event.verified){paymentExample.message='rejected';return;}
  if(paymentExample.events.includes(event.id)){paymentExample.message='duplicate';return;}
  if(paymentExample.order===event.order){paymentExample.message='orderDuplicate';return;}
  paymentExample.events.push(event.id);paymentExample.order=event.order;
  paymentExample.plan=event.plan;paymentExample.paid=true;paymentExample.message='accepted';
}
function renderPaymentExample(){
  paymentPanel.replaceChildren(el('h2',payText('title')),el('p',payText('note'),'notice'),el('p',payText('flow')));
  const grid=el('div',undefined,'grid'),controls=el('div'),label=el('label',payText('plan'));
  label.htmlFor='payment-plan';const select=el('select');select.id='payment-plan';
  for(const [value,key]of [['single','single'],['annual','annual']]){const o=el('option',payText(key));o.value=value;o.selected=paymentExample.plan===value;select.append(o);}
  select.disabled=paymentExample.paid;select.onchange=()=>{paymentExample.plan=select.value;};
  controls.append(label,select);
  const actions=el('div',undefined,'row');actions.style.marginTop='16px';
  for(const key of ['invalid','confirm','replay','reset']){const b=el('button',payText(key),key==='confirm'?'primary':undefined);b.id='payment-'+key;
    b.disabled=(key==='replay'&&!paymentExample.paid)||(key==='confirm'&&paymentExample.paid);
    b.onclick=()=>{if(key==='reset'){paymentExample={paid:false,plan:'annual',events:[],order:null,message:'ready'};}
      else applyPaymentExample({id:key==='invalid'?'evt_demo_invalid':'evt_demo_paid_001',order:'order_demo_001',verified:key!=='invalid',plan:paymentExample.plan});renderPaymentExample();};actions.append(b);}
  controls.append(actions);const result=el('article');result.id='payment-result';result.setAttribute('aria-live','polite');
  result.append(el('strong',payText(paymentExample.message)),el('p',`${payText('order')}: ${paymentExample.paid?1:0}`),el('p',`${payText('credit')}: ${paymentExample.paid?1:0}`),el('p',`${payText('held')}: ${paymentExample.paid&&paymentExample.plan==='annual'?1:0}`));
  if(paymentExample.order)result.append(el('small',`${paymentExample.order} · evt_demo_paid_001`));grid.append(controls,result);paymentPanel.append(grid,el('p',payText('production'),'muted'),el('p',payText('scope'),'muted'));
}
$('language').addEventListener('click',renderPaymentExample);
renderPaymentExample();
