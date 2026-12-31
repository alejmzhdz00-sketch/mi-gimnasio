// Cuentapasos con el acelerómetro. Solo funciona con la app abierta y la pantalla encendida: iOS no deja más a una web.
const Podometro=(()=>{
  // Recibe aceleración con gravedad (m/s²) y tiempo (ms); devuelve los pasos acumulados
  function detector(){
    let g=null,s=0,t0=null,sube=false,pico=0,media=2,ult=-1e9,racha=[],n=0;
    return(x,y,z,t)=>{
      const m=Math.hypot(x,y,z);if(!Number.isFinite(m))return n;
      if(g===null){g=m;t0=t;return n}
      const dt=Math.min(.2,Math.max(.001,(t-t0)/1000));t0=t;
      g+=(m-g)*(1-Math.exp(-dt/.9));s+=(m-g-s)*(1-Math.exp(-dt/.055)); // quita la gravedad y suaviza el temblor
      if(t-ult>2000&&racha.length){racha=[];media=2}
      const alto=Math.max(.6,media*.42);
      if(!sube&&s>alto){sube=true;pico=s}
      else if(sube){
        pico=Math.max(pico,s);
        if(s<0){sube=false;const d=t-ult;
          if(d>=290){ult=t;media+=(Math.min(pico,8)-media)*.25;
            const r=racha.filter(v=>v).sort((a,b)=>a-b),med=r[r.length>>1];
            // andar es regular: hacen falta 6 impactos seguidos con ritmo parecido para empezar a contar
            if(d<=1500&&(!med||(d>med*.55&&d<med*1.7))){racha.push(d);if(racha.length===6)n+=6;else if(racha.length>6){n++;if(racha.length>12)racha.splice(6,1)}}
            else racha=[0]}}
      }
      return n};
  }
  let on=null,lock=null;
  const despierta=async()=>{try{lock=await navigator.wakeLock?.request('screen')}catch{lock=null}return!!lock};
  return{detector,
    async empieza(fn){
      const E=self.DeviceMotionEvent;if(!E)throw Error('sin sensor');
      if(await E.requestPermission?.()==='denied')throw Error('sin permiso');
      this.para();const d=detector();let vivo=false;
      on=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;vivo=true;fn(d(a.x,a.y,a.z,e.timeStamp||performance.now()))};
      addEventListener('devicemotion',on);const fija=await despierta();
      return{fija,vivo:()=>vivo}},
    despierta,
    para(){if(on)removeEventListener('devicemotion',on);on=null;lock?.release?.().catch(()=>{});lock=null}};
})();
if(typeof module!=='undefined')module.exports=Podometro;
