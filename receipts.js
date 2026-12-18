/* Mehrsprachige Belegerkennung. Keine Übertragung von Beleginhalten. */
(function(root){
'use strict';
const countries={
 DE:['Deutschland','deu','EUR'],AT:['Österreich','deu','EUR'],CZ:['Tschechien','ces','CZK'],SK:['Slowakei','slk','EUR'],
 HU:['Ungarn','hun','HUF'],SI:['Slowenien','slv','EUR'],HR:['Kroatien','hrv','EUR'],BA:['Bosnien und Herzegowina','bos hrv srp','BAM'],
 RS:['Serbien','srp srp_latn','RSD'],ME:['Montenegro','srp srp_latn','EUR'],MK:['Nordmazedonien','mkd sqi','MKD'],
 AL:['Albanien','sqi','ALL'],GR:['Griechenland','ell','EUR'],RO:['Rumänien','ron','RON'],BG:['Bulgarien','bul','EUR'],
 MD:['Moldau','ron rus','MDL'],PL:['Polen','pol','PLN'],UA:['Ukraine','ukr','UAH']
};
const labels={
 EUR:/€|\beur(?:o)?\b/i,BGN:/\bbgn\b|(?:^|\s)лв\.?(?=\s|$)|лева/i,RON:/\bron\b/i,MDL:/\bmdl\b/i,
 UAH:/₴|грн|\buah\b/i,PLN:/\bpln\b|zł/i,ALL:/\ball\b|\blek[ëe]?\b/i,HUF:/\bhuf\b|\bft\b/i,
 RSD:/\brsd\b|рсд|дин(?:ар)?\.?|\bdin\.?(?=\s|$)/i,CZK:/\bczk\b|kč/i,MKD:/\bmkd\b|денари|(?:^|\s)ден\./i,BAM:/\bbam\b|\bkm\b/i
};
const totals=/(?:^|\s)(?:gesamt(?:betrag|summe)?|endbetrag|zu zahlen|brutto|summe|zahlbetrag|grand total|total(?:i|e|ul)?|de plat[ăa]|suma de plat[ăa]|obligimi|p[ëe]r pages[ëe]|paguaj|ukupno|svega|za (?:platiti|uplatu)|укупно|за уплату|общо|крайна сума|за плащане|сума за плащане|вкупно|за пла[ќк]ање|до сплати|всього|разом|итого|к оплате|fizetend[őo]|[öo]sszesen|celkem|celkom|k [úu]hrad[ěe]|na [úu]hradu|skupaj|za pla[čc]ilo|razem|do zap[łl]aty|suma|σ[ύυ]νολο|πληρωτ[έε]ο)(?=[\s:.,=*€\d]|$)/iu;
const exclude=/subtotal|sub.total|zwischen|netto|net total|ohne mwst|без ддс|без пдв|fara tva|fără tva|tax amount|change|rückgeld|ресто|kusur|пдв износ|gesamt.*steuer/i;
const kinds=[
 ['AdBlue',/ad.?blue/i],['Diesel',/diesel|dizel|motorin|нафта|дизел|πετρέλαιο|gazoil|gasoil|nafta|gázolaj|gazoil/i],
 ['Benzin',/benzin|бензин|petrol|gasoline|бензін|unleaded|super 95/i],['Hotel',/hotel|pension|motel|overnight|хотел|готель|гостиница|ξενοδοχ|cazare/i],
 ['Parkgebühr',/park(ing|en|platz|gebühr)|паркинг|парков/i],['PKW Vignette',/vignett|viniet|vinjet|винет|matrica/i],
 ['Brückenmaut',/brückenmaut|bridge toll|pod tax/i],['Fähre',/ferry|fähre|trajekt|ферибот/i],
 ['Verpflegung',/restaurant|restoran|ресторан|ресторант|cafe|café|bistro|gaststätte|taverna|εστιατόριο/i]
];
function amount(s){
 let v=String(s).trim();
 if(!/^-?(?:\d+|\d{1,3}([., '’])\d{3}(?:\1\d{3})*)(?:[.,]\d{1,2})?$/.test(v))return null;
 const dec=v.match(/[.,]\d{1,2}$/)?.[0]||'',whole=dec?v.slice(0,-dec.length):v;
 if(dec&&whole.includes(dec[0]))return null;
 const n=Number(whole.replace(/[., '’]/g,'')+(dec?'.'+dec.slice(1):''));
 return Number.isSafeInteger(Math.round(n*100))?n:null;
}
function dates(text){
 let found=new Set();
 for(const x of text.matchAll(/\b(\d{4}|\d{1,2})[./-](\d{1,2})[./-](\d{4}|\d{2})\b/g)){
  const [a,m,b]=x.slice(1);let y=a.length===4?a:b,d=a.length===4?b:a;
  if(y.length===2)y='20'+y;
  const iso=y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0');
  if(+y>=1990&&+y<2100&&Number.isFinite(Date.parse(iso))&&new Date(iso).toISOString().slice(0,10)===iso)found.add(iso);
 }
 return [...found];
}
function currencies(s,country){
 const out=Object.keys(labels).filter(k=>labels[k].test(s));
 if(/\blei\b/i.test(s)&&!out.some(c=>c==='RON'||c==='MDL'))out.push(country==='MD'?'MDL':country==='RO'?'RON':'LEI');
 return out;
}
function extract(text,name='',hint=''){
 const lines=text.normalize('NFC').replace(/\u00a0/g,' ').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const allDates=dates(text),options=[],warnings=[];
 const script=[[/\p{Script=Cyrillic}/u,'Kyrillisch'],[/\p{Script=Greek}/u,'Griechisch'],[/\p{Script=Latin}/u,'Lateinisch']].filter(x=>x[0].test(text)).map(x=>x[1]).join(' / ');
 let country=hint||Object.keys(countries).find(k=>new RegExp('\\b'+countries[k][0]+'\\b','iu').test(text))||'';
 const clue=[['BG',/българия|софия|за плащане|общо/i],['RS',/србија|srbija|београд|beograd/i],['GR',/[\u0370-\u03ff]/],['AL',/shqip|tiran[ëa]|totali/i],['MD',/moldova|chi[sșş]in[aă]u/i],['RO',/rom[aâ]nia|bucure[sș]ti/i],['UA',/україна|до сплати/i],['AT',/austria|wien/i],['DE',/germany|berlin/i]];
 if(!country)country=clue.find(x=>x[1].test(text))?.[0]||'';
 for(let i=0;i<lines.length;i++){
  const line=lines[i];if(exclude.test(line))continue;
  const total=totals.test(line);
  if(!total&&/mwst|vat|tva|pdv|ддс|пдв|данък|tax|ust\.|%|rabatt|discount/i.test(line))continue;
  let part=total?line.slice(line.search(totals)):line;
  if(total&&!/\d/.test(part)&&lines[i+1]&&/^[\s€\d.,-]|^[A-Z]{3}\s*\d/.test(lines[i+1]))part+=' '+lines[i+1];
  const codes=currencies(part,country);
  if(!total&&!codes.length)continue;
  const nums=part.replace(/\d{1,4}[./-]\d{1,2}[./-]\d{2,4}|\d{1,2}:\d\d|\d+(?:[.,]\d+)?\s*%/g,'').match(/-?(?:\d{1,3}(?:[ '’]\d{3})+|\d+)(?:[.,]\d+)*/g)||[];
  if(total&&nums.some(n=>amount(n)===null)){warnings.push('Zahlenformat unklar · Original prüfen');continue}const v=amount(nums.at(-1)||'');if(v===null||v===0)continue;
  options.push({v,codes,line:part,total,score:(total?10:0)+(codes.length?2:0)+(nums.length===1?1:0),many:nums.length>1});
 }
 options.sort((a,b)=>b.score-a.score);
 const first=options[0],codes=[...new Set(options.flatMap(o=>o.codes))];
 const code=first?.codes[0]||(codes.length===1?codes[0]:'');
 if(!country&&code&&code!=='EUR')country=Object.keys(countries).find(k=>countries[k][2]===code)||(code==='BGN'?'BG':'');
 const cur=code==='LEI'?'':code;
 if(!first?.total)warnings.push('Endsumme prüfen');
 if(first?.many||options.some(o=>o.total&&o.v!==first.v))warnings.push('Mehrere Beträge');
 if(codes.length>1)warnings.push('Mehrere Währungen');
 if(!cur)warnings.push('Währung offen');
 if(allDates.length!==1)warnings.push(allDates.length?'Mehrere Daten':'Datum offen');
 if(first?.v<0)warnings.push('Gutschrift prüfen');
 const ref=text.match(/(?:rechnung(?:snummer)?|invoice|receipt|beleg|bon|фактура|рачун|fatura|factura|faturë|чек)\s*(?:nr\.?|no\.?|number|бр\.?|№|#)?\s*[:#-]?\s*([A-Z-]*\d[\w/-]*)/iu)?.[1]||'';
 const number=name.match(/(?:beleg|anlage|bon|receipt)[ _.-]*(\d+)(?!\d)/i)?.[1]||'';
 const position=name.match(/(?:pos(?:ition)?)[ _.-]*(\d+)(?!\d)/i)?.[1]||'';
 const merchant=lines.slice(0,6).find(s=>s.length>=3&&s.length<90&&/\p{L}{3}/u.test(s)&&!totals.test(s)&&!dates(s).length&&!/^(rechnung|steuer|kassenbon|invoice|receipt|bon |фактура|фискал|tel|beleg|datum|date|www|https)/i.test(s))||'';
 const kind=kinds.find(x=>x[1].test(text))?.[0]||'Sonstiges';
 return {date:allDates[0]||'',value:first?.v??'',cur,merchant,ref,number,position,country,script,kind,warnings,evidence:first?.line||''};
}
function match(x,rows){
 const candidates=rows.map((r,i)=>{
  const price=Number(String(r.betrag).replace(',','.')),same=!!x.value&&Number.isFinite(price)&&Math.abs(price-Number(x.value))<.005;
  const currency=x.cur&&x.cur===r.cur,date=x.date&&x.date===r.datum;
  const named=!!((x.number&&r.beleg&&+x.number===+r.beleg)||(x.position&&+x.position===i+1));
  const ref=x.ref&&x.ref.length>=3&&String(r.info||'').includes(x.ref);
  const vendor=x.merchant?.length>=4&&String(r.bez||'').toLowerCase().includes(x.merchant.toLowerCase());
  const conflict=(x.cur&&!currency)||(x.date&&!date&&r.datum)||(x.value&&!same);
  const score=(same?5:0)+(currency?1:0)+(date?3:0)+(named?6:0)+(ref?4:0)+(vendor?2:0);
  return {r,i,score,named,strong:!!(same&&currency&&date&&!conflict&&!x.warnings.length)};
 }).filter(c=>c.score>=5).sort((a,b)=>b.score-a.score);
 const top=candidates[0],tie=top&&candidates[1]?.score===top.score;
 const conflict=!!((x.number&&(!top||+top.r.beleg!==+x.number))||(x.position&&(!top||top.i+1!==+x.position)));
 const safe=!!(!conflict&&top?.strong&&!candidates.some(c=>c!==top&&c.strong)&&!tie&&!candidates.some(c=>c!==top&&c.named));
 return {safe,conflict,id:tie?'':top?.r.id||'',suggested:candidates.slice(0,3).map(c=>c.i+1)};
}
root.ReceiptTools={countries,extract,match,amount};
})(typeof window==='undefined'?module.exports:window);
