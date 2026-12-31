// Lector de códigos de barras (EAN-13, EAN-8, UPC-A) y consulta de productos en Open Food Facts.
const Escaner=(()=>{
  let flujo=null,seguir=0,lector=null;
  const lee=()=>{
    if(!lector){const h=new Map();h.set(ZXing.DecodeHintType.POSSIBLE_FORMATS,[ZXing.BarcodeFormat.EAN_13,ZXing.BarcodeFormat.EAN_8,ZXing.BarcodeFormat.UPC_A]);h.set(ZXing.DecodeHintType.TRY_HARDER,true);lector=new ZXing.MultiFormatReader();lector.setHints(h)}
    return lector};
  // Dígito de control GS1: evita aceptar un número mal leído o mal tecleado
  const valido=c=>{if(!/^(\d{8}|\d{12}|\d{13})$/.test(c))return false;const d=[...c].map(Number),k=d.pop();return(10-d.reverse().reduce((s,n,i)=>s+n*(i%2?1:3),0)%10)%10===k};
  const normal=c=>c.length===12?'0'+c:c;
  function decodifica(cv){
    const w=cv.width,h=cv.height,p=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,g=new Uint8ClampedArray(w*h);
    for(let i=0,j=0;i<g.length;i++,j+=4)g[i]=(p[j]*306+p[j+1]*601+p[j+2]*117)>>10;
    try{const r=lee().decode(new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.RGBLuminanceSource(g,w,h)))).getText();return valido(r)?normal(r):null}catch{return null}
  }
  const lienzo=(src,w,h,ancho,gira)=>{const e=Math.min(1,ancho/w),c=document.createElement('canvas'),W=Math.round(w*e),H=Math.round(h*e);c.width=gira?H:W;c.height=gira?W:H;const x=c.getContext('2d',{willReadFrequently:true});if(gira){x.translate(H,0);x.rotate(Math.PI/2)}x.drawImage(src,0,0,W,H);return c};
  return{valido,normal,
    async camara(video,alLeer){
      this.para();const yo=++seguir;
      const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
      if(yo!==seguir){s.getTracks().forEach(t=>t.stop());return}
      flujo=s;video.srcObject=s;await video.play();let antes='';
      const paso=()=>{if(yo!==seguir)return;if(video.videoWidth){const c=decodifica(lienzo(video,video.videoWidth,video.videoHeight,960));if(c&&c===antes){this.para();alLeer(c);return}if(c)antes=c}setTimeout(paso,120)};paso();
    },
    para(){seguir++;flujo?.getTracks().forEach(t=>t.stop());flujo=null},
    async foto(file){let i;try{i=await createImageBitmap(file)}catch{i=new Image();const u=URL.createObjectURL(file);i.src=u;await i.decode();URL.revokeObjectURL(u)}for(const a of[1600,1000,640])for(const g of[false,true]){const c=decodifica(lienzo(i,i.width,i.height,a,g));if(c)return c}return null},
    // Devuelve {n,kcal,p,c,g,racion} con null en lo que la ficha no trae; null si no existe; lanza 'red' si no se puede consultar
    async producto(ean){
      const campos='product_name,product_name_es,brands,nutriments,serving_quantity,nutrition_data_per';
      let r;try{r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${ean}.json?fields=${campos}`)}catch{throw Error('red')}if(!r.ok&&r.status!==404)throw Error('red');
      let j;try{j=await r.json()}catch{throw Error('red')}
      return this.ficha(j);
    },
    ficha(j){
      const x=j?.product;if(!x)return null;const u=x.nutriments||{},n=k=>u[k]===undefined||u[k]===''||!Number.isFinite(+u[k])||+u[k]<0?null:+u[k];
      let k=n('energy-kcal_100g');if(k==null&&n('energy-kj_100g')!=null)k=n('energy-kj_100g')/4.184; // 1 kcal = 4,184 kJ
      const r=v=>v==null?null:Math.round(v*100)/100,marca=String(x.brands||'').split(',')[0].trim(),nom=String(x.product_name_es||x.product_name||'').trim();
      return{n:[nom,marca&&!nom.toLowerCase().includes(marca.toLowerCase())?marca:''].filter(Boolean).join(', '),kcal:r(k),p:r(n('proteins_100g')),c:r(n('carbohydrates_100g')),g:r(n('fat_100g')),racion:+x.serving_quantity>0?r(+x.serving_quantity):null};
    }};
})();
