/* Garment-level prompt edits. Color words after the garment noun (lining,
 * piping, buttons, buckles) are intentionally preserved. */
const PART_COLORS = {
 ivory:['아이보리','#ece5d5','ivory'], black:['블랙','#27272c','black'], charcoal:['차콜','#55555e','charcoal'],
 navy:['네이비','#33415e','navy'], blue:['더스티 블루','#7196b6','dusty blue'], brown:['초콜릿','#795743','chocolate brown'],
 camel:['카멜','#b4926d','camel'], burgundy:['버건디','#773c4d','burgundy'], green:['세이지','#87927a','sage green'],
 olive:['올리브','#62694d','olive'], pink:['더스티 핑크','#c58e9c','dusty pink'], lavender:['라벤더','#aaa0c2','lavender'],
 yellow:['버터 옐로','#deca89','butter yellow'], gray:['그레이','#999ba3','gray'],
 mint:['민트','#7bd9b5','mint green'], red:['레드','#df303d','red'], cobalt:['코발트','#315be3','cobalt blue'],
 coral:['코랄','#f27c70','coral'], turquoise:['터쿼이즈','#28babc','turquoise'], orange:['오렌지','#f28b35','orange'],
 lemon:['레몬 옐로','#f3d94e','lemon yellow'], emerald:['에메랄드','#18946a','emerald green'],
 hotpink:['핫핑크','#e84694','hot pink'], purple:['바이올렛','#8651c3','violet'],
 // Concept colors
 white:['화이트','#f7f6f2','white'], cream:['크림','#efe3c8','cream'], oatmeal:['오트밀','#d9ccb4','oatmeal'],
 sand:['샌드 베이지','#cdb690','sand beige'], taupe:['토프','#9c8b7a','taupe'], lightgray:['라이트 그레이','#c9cacd','light gray'],
 ash:['애시 그레이','#8a8d92','ash gray'], silver:['실버','#c3c7cc','metallic silver'], champagne:['샴페인','#e3d0a8','champagne'],
 gold:['골드','#c9a64a','metallic gold'], tan:['탄','#b88a5c','tan'], cognac:['코냑','#9a5630','cognac brown'],
 espresso:['에스프레소','#3f2b22','dark brown'], rust:['러스트','#a4492b','rust'], terracotta:['테라코타','#c46a4a','terracotta'],
 mustard:['머스터드','#c99a2e','mustard yellow'], forest:['포레스트 그린','#2f4a37','forest green'], moss:['모스 그린','#6f7a45','moss green'],
 khaki:['카키','#8c8259','khaki'], pistachio:['피스타치오','#b9cf95','pistachio green'], lime:['라임','#b7dc3c','lime green'],
 teal:['틸','#1f6f73','teal'], aqua:['아쿠아','#7fd6e3','aqua blue'], babyblue:['베이비 블루','#b9d5ee','baby blue'],
 skyblue:['스카이 블루','#7fb6e3','sky blue'], slate:['슬레이트 블루','#5b6b82','slate blue'], indigo:['인디고','#2e3a66','indigo'],
 midnight:['미드나이트','#1e2233','midnight navy'], wine:['와인','#5a1f2d','wine red'], oxblood:['옥스블러드','#4a1820','oxblood'],
 cherry:['체리 레드','#b3122e','cherry red'], rose:['로즈','#d77a91','rose pink'], babypink:['베이비 핑크','#f4c6d3','baby pink'],
 peach:['피치','#f6b896','peach'], lilac:['라일락','#c9b3e0','lilac'], plum:['플럼','#5e3553','plum'],
 blush:['블러시 핑크','#efc6c3','blush pink'], nude:['누드 베이지','#e2c3a9','nude beige'], powderblue:['파우더 블루','#b9cde3','powder blue'],
 pearl:['펄 아이보리','#efe9df','pearl ivory'], mauve:['모브','#b07f86','mauve'],
 lightwash:['라이트 워시','#a3bdd6','light wash blue'], midwash:['미디엄 워시','#5d7fa6','medium wash blue'], darkwash:['다크 워시','#2c3c5a','dark wash indigo']
};
/* Concept palettes: ordered from the style's signature tones to its accents. */
const CONCEPT_PALETTES = {
 '시티보이':['navy','red','skyblue','cream','brown','forest','mint','cobalt','mustard','rust','plum','white','orange','slate'],
 '바이커':['black','charcoal','wine','cobalt','espresso','cherry','forest','silver','ivory','plum','ash','navy'],
 '빈티지 테일러링':['taupe','olive','ivory','brown','navy','wine','forest','camel','mustard','rose','slate','cognac'],
 '프린세스':['ivory','blush','powderblue','champagne','pearl','babypink','lilac','cream','pink','mauve','green','oatmeal','navy','burgundy','babyblue','rose'],
 '프린스':['ivory','navy','cream','babyblue','lightgray','camel','oatmeal','charcoal','gray','slate','forest','burgundy','cobalt','champagne','taupe','espresso','midnight','sand'],
 '모던 남성':['navy','ivory','charcoal','oatmeal','taupe','cobalt','forest','olive','camel','slate','espresso','black','sand','babyblue','rust'],
 '테일러드 프레피':['black','cobalt','ivory','wine','midnight','forest','charcoal','indigo','plum','burgundy','white','slate','cherry','navy'],
 '세일러 프레피':['black','ivory','navy','white','wine','cherry','babyblue','midnight','forest','plum','cream','slate','burgundy','charcoal'],
 '케이프 프레피':['ivory','cream','champagne','black','navy','wine','forest','babyblue','lilac','burgundy','camel','espresso','slate','plum'],
 '빈티지 프레피':['brown','navy','black','ivory','forest','wine','camel','teal','rust','mustard','cream','cherry','plum','slate','cognac','charcoal'],
 '소프트 프레피':['skyblue','navy','cream','mint','babypink','lilac','cherry','cobalt','plum','white','pistachio','gray','wine'],
 '레트로 남성 클래식':['black','charcoal','camel','brown','espresso','cognac','navy','midnight','oxblood','burgundy','cherry','forest','olive','cream','ivory','taupe','slate','rust'],
 '레트로 남성 캐주얼':['black','charcoal','olive','khaki','sand','cream','ivory','brown','cognac','navy','indigo','burgundy','forest','green','rust','mustard','taupe','skyblue'],
 '빈티지 로맨틱':['black','ivory','burgundy','cream','forest','green','emerald','rose','pink','mauve','plum','brown','cognac','cherry','navy','powderblue','teal','rust'],
 '페미닌':['rose','ivory','navy','plum','mint','skyblue','cherry','lilac','cream','wine','peach','pistachio','cobalt','babypink'],
 '긱시크 프레피':['forest','wine','mustard','navy','cream','camel','cognac','moss','oatmeal','slate','charcoal','rust','plum','babyblue','teal'],
 '맥블링 Y2K':['hotpink','babypink','babyblue','lilac','aqua','lime','lemon','white','silver','champagne','gold','purple','coral','turquoise','cherry','black'],
 '아쿠비 Y2K':['black','charcoal','ash','silver','lightgray','white','midnight','slate','khaki','moss','babyblue','lilac','wine','teal','mint'],
 '인디 슬리즈':['black','charcoal','oxblood','wine','cherry','midnight','forest','plum','rust','ash','cream','khaki','cognac','silver'],
 '핑크 Y2K':['babypink','hotpink','rose','white','cherry','lilac','babyblue','lemon','mint','peach','purple','black','silver'],
 '모토 보헤미안':['cognac','espresso','rust','terracotta','mustard','cream','oatmeal','khaki','moss','wine','tan','sand','teal','black'],
 '발레코어':['babypink','ivory','white','rose','lilac','peach','champagne','babyblue','yellow','mint','pistachio','lightgray','plum','black'],
 '아메리칸 캐주얼':['navy','cherry','forest','white','gray','cream','mustard','cobalt','burgundy','khaki','tan','skyblue','orange','black'],
 '클래식 캐주얼':['navy','sand','khaki','white','olive','camel','forest','babyblue','burgundy','cream','slate','tan','cognac','green'],
 '클래식 레이어드':['camel','espresso','brown','charcoal','black','cream','oatmeal','olive','wine','navy','taupe','forest','rust'],
 '빈티지 스트리트':['black','midnight','navy','charcoal','oxblood','forest','mustard','khaki','cream','rust','ash','teal','wine'],
 '소프트 Y2K':['cream','oatmeal','babypink','babyblue','lilac','white','brown','black','mint','yellow','peach','pistachio','lightgray'],
 '올드머니':['ivory','cream','navy','camel','sand','oatmeal','forest','burgundy','babyblue','taupe','cognac','espresso','green','champagne','wine'],
 'Y2K 스트리트웨어':['cobalt','red','lime','orange','silver','black','white','slate','skyblue','aqua','lemon','purple','ash','navy'],
 '펑크 프레피':['black','oxblood','cherry','navy','forest','plum','charcoal','wine','white','mustard','purple','cobalt','ash'],
 '캐주얼':['navy','white','gray','skyblue','khaki','olive','black','cream','mustard','coral','green','slate','orange'],
 '미니멀':['black','white','ivory','oatmeal','taupe','charcoal','gray','lightgray','green','slate','camel','navy','espresso'],
 '프레피':['navy','white','cream','babyblue','cherry','forest','burgundy','mint','coral','yellow','khaki','teal','pink'],
 '클래식':['camel','brown','charcoal','navy','cream','ivory','burgundy','forest','olive','black','taupe','wine','rust'],
 '스트리트':['black','olive','khaki','gray','charcoal','orange','cobalt','red','white','cream','sand','forest','lime'],
 '포멀':['black','charcoal','navy','midnight','wine','white','ivory','slate','burgundy','forest','gray','plum'],
 '클래식 프레피':['navy','burgundy','forest','cream','white','camel','gray','wine','babyblue','black','mustard','plum']
};
const CATEGORY_PALETTES = {'캐주얼·미니멀':'캐주얼','클래식·올드머니':'클래식','프레피':'프레피','스트리트·Y2K':'Y2K 스트리트웨어'};
/* Styles whose palette is used as-is, without seasonal accents. */
const FIXED_PALETTE_STYLES = ['테일러드 프레피','세일러 프레피','케이프 프레피','프린세스','프린스','모던 남성','빈티지 프레피','빈티지 로맨틱','레트로 남성 클래식','레트로 남성 캐주얼'];
/* Leather/shoe tones shown first for shoes, belts and bags of a palette. */
const ACCESSORY_PALETTES = {'프린세스':['ivory','nude','blush','cream','champagne','black','espresso','tan']};
const SEASON_ACCENTS = {
 '봄':['babypink','mint','yellow','babyblue','lilac','pistachio','peach'],
 '여름':['aqua','coral','lemon','skyblue','white','turquoise','lime'],
 '가을':['rust','mustard','cognac','wine','moss','terracotta'],
 '겨울':['midnight','oxblood','forest','cream','charcoal','slate']
};
const ACCESSORY_NEUTRALS = ['black','espresso','cognac','tan','white','ivory','burgundy','silver'];
const LEG_NEUTRALS = ['white','black','cream','charcoal','gray','navy'];
const DENIM_WASHES = ['lightwash','midwash','darkwash','black','ash','white','cream'];
const PART_TYPES = [
 ['dress','원피스',/\b(?:(?:shirt )?dress(?!\s+shoes\b)|sundress|shirtdress)\b/i],
 ['outer','재킷 / 아우터',/\b(?:(?:shirt )?jacket|blazer|(?:over)?coat|blouson|bomber|suit|cape)\b/i],
 ['layer','가디건 / 레이어',/\b(?:cardigan|bolero|(?:sweater )?vest|hoodie)\b/i],
 ['top','상의',/\b(?:knit(?=\s*$)|t-shirt|tee|shirt(?! dress| jacket)|blouse|camisoles?|tank top|turtleneck|sweater|sweatshirt|jersey|polo|undershirt|(?<![-\w])(?<!standalone |low |high )top(?!-handle))\b/i],
 ['bottom','하의',/\b(?:miniskirt|skirt|shorts|sweatpants|pants|trousers|jeans|chinos)\b/i],
 ['shoes','신발',/\b(?:boots|sneakers|loafers|brogues|shoes|sandals|slippers|flats|heels|pumps)\b/i],
 ['leg','양말 / 레그웨어',/\b(?:socks|tights|thighhighs|leg warmers)\b/i],
 ['bag','가방',/\b(?:bag|handbag|backpack|satchel|purse)\b/i],
 ['scarf','목도리 / 타이',/\b(?:scarf|necktie|tie|choker)\b/i],
 ['belt','벨트',/\bbelt\b/i],
 ['hat','모자 / 헤어',/\b(?:beret|beanie|hat|cap|headband|earmuffs|hair ribbon|hair clips)\b/i]
];
const PART_COLOR_WORDS = [...new Set([...COLOR_WORDS,...Object.values(PART_COLORS).map(c=>c[2]),'dusty blue','butter yellow','pale blush','blush','pearl gray','medium gray','royal blue','nude pink','dusty rose','pale sky blue','light oatmeal','dark chocolate brown','dark grey','light grey','grey','lavender','red','green','yellow','purple','orange','silver','gold'])].sort((a,b)=>b.length-a.length);
/* trims: optional [{label, of: parent part index, color: trim color words, after: only mentions after this word, type: palette type}] */
function garmentParts(prompt,trims=[]){
 const parts=[];
 // Keep offsets into the original prompt, including layered garments in one tag.
 const chunks=prompt.matchAll(/[^,;.]+/g);
 for(const chunk of chunks){
  const clauses=chunk[0].matchAll(/(?:(?!\s(?:over|under|with a)\s).)+/g);
  for(const clause of clauses){
   let s=clause[0],base=chunk.index+clause.index;
   const lead=s.match(/^\s*(?:(?:over|under|with a|separate)\s+)?/)[0];base+=lead.length;s=s.slice(lead.length);
   const hits=PART_TYPES.map(([type,label,re])=>({type,label,match:re.exec(s)})).filter(x=>x.match).sort((a,b)=>a.match.index-b.match.index);
   if(!hits.length)continue;
   const h=hits[0];
   // A dress's own skirt or matching belt described in a later clause is a detail, not a separate garment.
   const prev=parts[parts.length-1];
   if(prev&&prev.type==='dress'&&!/\b(?:separate|matching tartan|matching \w+ (?:skirt|shorts))\b/i.test(s)&&((h.type==='bottom'&&/\bwaist\b/i.test(s))||(h.type==='belt'&&/\bmatching belt\b/i.test(s))))continue;
   const prefix=s.slice(0,h.match.index),start=base,end=base+h.match.index;
   const source=(prefix.match(new RegExp('\\b('+PART_COLOR_WORDS.join('|')+')\\b','gi'))||[]).join(' / ');
   parts.push({id:'part-'+parts.length,type:h.type,label:h.label,noun:h.match[0],start,end,phraseEnd:base+s.length,source,phrase:s.trim()});
  }
 }
 // Distinguish repeated layers (outer shirt / undershirt, tights / leg warmers).
 const names={'cape':'케이프','sweatpants':'트레이닝 팬츠','slippers':'슬리퍼','overcoat':'코트','bomber':'봄버','shirt jacket':'셔츠 재킷','shirt dress':'셔츠 원피스','shirtdress':'셔츠 원피스','knit':'니트','dress':'원피스','sundress':'원피스','jacket':'재킷','blazer':'블레이저','coat':'코트','cardigan':'가디건','bolero':'볼레로','hoodie':'후디','vest':'베스트','sweater vest':'니트 베스트','t-shirt':'티셔츠','tee':'티셔츠','shirt':'셔츠','blouse':'블라우스','camisole':'캐미솔','camisoles':'캐미솔','tank top':'탱크톱','turtleneck':'터틀넥','sweater':'니트','polo':'폴로','undershirt':'이너','miniskirt':'미니스커트','skirt':'스커트','shorts':'반바지','pants':'팬츠','trousers':'슬랙스','jeans':'데님','chinos':'치노','socks':'양말','tights':'타이츠','leg warmers':'레그워머','belt':'벨트','scarf':'목도리','necktie':'넥타이','tie':'타이','headband':'헤어밴드','hair clips':'헤어핀','hair ribbon':'헤어리본'};
 const counts={};
 for(const p of parts){p.label=names[p.noun.toLowerCase()]||p.label;counts[p.label]=(counts[p.label]||0)+1;if(counts[p.label]>1)p.label+=' '+counts[p.label];}
 // Trim parts (collar, ribbon, cuffs) recolor every mention of their color inside the parent garment's tag.
 for(const t of trims||[]){
  const parent=parts[t.of];if(!parent)continue;const ranges=[];
  const re=new RegExp('\\b'+t.color.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','gi');let m;
  let from=parent.end;if(t.after){const k=prompt.slice(from,parent.phraseEnd).indexOf(t.after);if(k<0)continue;from+=k;}
  const tail=prompt.slice(from,parent.phraseEnd);
  while((m=re.exec(tail)))ranges.push([from+m.index,from+m.index+m[0].length]);
  if(ranges.length)parts.push({id:'part-'+parts.length,type:t.type||'trim',label:t.label,noun:'trim',start:ranges[0][0],end:ranges[0][1],ranges,source:t.color,phrase:t.label});
 }
 return parts;
}
function partPalette(part,outfit){
 const unique=list=>[...new Set(list)].filter(k=>PART_COLORS[k]);
 const style=outfit.palette||outfit.style,concept=CONCEPT_PALETTES[style]||CONCEPT_PALETTES[CATEGORY_PALETTES[outfit.category]]||CONCEPT_PALETTES['캐주얼'];
 const season=FIXED_PALETTE_STYLES.includes(style)?[]:SEASON_ACCENTS[outfit.season]||[];
 // Signature tones stay first; the accent tail rotates per outfit and part for variety.
 const seed=[...(outfit.id+part.type+part.noun)].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);
 const head=concept.slice(0,5),tail=unique([...concept.slice(5),...season]).filter(k=>!head.includes(k));
 const shift=tail.length?seed%tail.length:0,rotated=[...tail.slice(shift),...tail.slice(0,shift)];
 let keys=unique([...head,...rotated]);
 if(/jeans|denim/i.test(part.noun+' '+part.phrase)&&part.type==='bottom')keys=unique([...DENIM_WASHES,...keys]);
 else if(['shoes','belt','bag'].includes(part.type)&&ACCESSORY_PALETTES[style])keys=unique([...ACCESSORY_PALETTES[style],...keys]);
 else if(['shoes','belt','bag'].includes(part.type)){
  const earthy=style==='페미닌'||concept.some(k=>['brown','camel','cognac','espresso','tan','khaki','sand'].includes(k));
  const fits=ACCESSORY_NEUTRALS.filter(k=>['black','white'].includes(k)||concept.includes(k)||(earthy&&['espresso','cognac','tan'].includes(k)));
  keys=unique([...fits.slice(0,5),...keys]);
 }
 else if(part.type==='leg')keys=unique([...LEG_NEUTRALS,...keys]);
 return keys.slice(0,14);
}

function partPrompt(prompt,parts,selections){
 const edits=[];
 for(const p of parts){
  const color=PART_COLORS[selections[p.id]];if(!color)continue;
  if(p.ranges){for(const [start,end] of p.ranges)edits.push({start,end,text:color[2]});continue;}
  let prefix=prompt.slice(p.start,p.end);
  // Replace only the dominant color, preserving a second stripe/argyle color.
  const re=new RegExp('\\b('+PART_COLOR_WORDS.join('|')+')\\b','i');
  prefix=re.test(prefix)?prefix.replace(re,color[2]):color[2]+' '+prefix;
  edits.push({start:p.start,end:p.end,text:prefix});
 }
 let result=prompt;
 for(const e of edits.sort((a,b)=>b.start-a.start))result=result.slice(0,e.start)+e.text+result.slice(e.end);
 return result;
}

/* Luminosity-preserving tint, shared by the editor and regression tests. */
function tintPixels(source,mask,hex){
 // Recolor the garment's dominant tone; contrasting trim, stripes and hardware keep their color.
 const output=new Uint8ClampedArray(source),target=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const lumOf=k=>.2126*source[k]+.7152*source[k+1]+.0722*source[k+2];
 const bins=new Float32Array(4096);let count=0;
 for(let i=0;i<mask.length;i++)if(mask[i]>127){const k=i*4;bins[(source[k]>>4)<<8|(source[k+1]>>4)<<4|source[k+2]>>4]+=1;count++;}
 if(!count)return output;
 const dist=(k,c,cl)=>{const l=lumOf(k);return Math.sqrt(((source[k]-l)-(c[0]-cl))**2+((source[k+1]-l)-(c[1]-cl))**2+((source[k+2]-l)-(c[2]-cl))**2+(.45*(l-cl))**2);};
 // The dominant tone is the candidate whose whole tone family covers the most pixels,
 // so glossy leather (spread over many shades) beats a small flat area such as an insole.
 const top=[...bins.keys()].filter(i=>bins[i]).sort((a,b)=>bins[b]-bins[a]).slice(0,6);
 let c0,c0l,sum,n=-1;
 for(const b of top){const c=[(b>>8&15)*16+8,(b>>4&15)*16+8,(b&15)*16+8],cl=.2126*c[0]+.7152*c[1]+.0722*c[2],s=[0,0,0];let m=0;
  for(let i=0;i<mask.length;i++)if(mask[i]>127){const k=i*4;if(dist(k,c,cl)<40){s[0]+=source[k];s[1]+=source[k+1];s[2]+=source[k+2];m++;}}
  if(m>n*1.05){n=m;sum=s;c0=c;c0l=cl;}}
 const anchor=n?sum.map(v=>v/n):c0,al=.2126*anchor[0]+.7152*anchor[1]+.0722*anchor[2],tl=.2126*target[0]+.7152*target[1]+.0722*target[2];
 for(let i=0;i<mask.length;i++)if(mask[i]){const k=i*4,lum=lumOf(k),delta=lum-al,d=dist(k,anchor,al);
  const near=d<=40?1:d>=90?0:1-(d-40)/50,a=mask[i]/255*near;if(!a)continue;
  // Carry the fabric's shading over, scaled to the target's own headroom.
  const nl=delta<0?tl+delta*Math.min(1.4,Math.max(.35,tl/Math.max(al,24))):tl+delta*Math.min(1.4,Math.max(.35,(255-tl)/Math.max(255-al,24)));
  for(let c=0;c<3;c++){const t=nl<tl?target[c]*Math.max(.06,nl/Math.max(tl,1)):target[c]+(255-target[c])*Math.min(1,(nl-tl)/Math.max(255-tl,1));output[k+c]=source[k+c]*(1-a)+Math.max(0,Math.min(255,t))*a;}
 }
 return output;
}

