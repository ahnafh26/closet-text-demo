export const wardrobe = [
  ['cream-knit','Cream knit','Oatmeal · Knitwear','top','knit','#d7cbb3',3,2],
  ['white-tee','White tee','Cotton · Everyday','top','tee','#f1eee6',1,1],
  ['grey-sweatshirt','Grey sweatshirt','Fleece · Relaxed','top','sweat','#9b9b93',3,1],
  ['navy-sweater','Navy wool sweater','Wool · Extra warm','top','knit','#2c3b4a',5,2],
  ['black-shirt','Black shirt','Cotton · Tailored','top','shirt','#303231',2,4],
  ['blue-shirt','Blue Oxford shirt','Cotton · Classic','top','shirt','#8eacba',2,3],
  ['brown-knit','Brown cardigan','Wool · Soft layers','top','cardigan','#816449',4,2],
  ['stripe-tee','Striped long sleeve','Cotton · Breton','top','stripe','#e2dccb',2,1],
  ['relaxed-jeans','Relaxed blue jeans','Denim · Straight leg','bottom','pants','#627f91',2,1],
  ['black-trousers','Black trousers','Tailored · Wide leg','bottom','pants','#343734',2,3],
  ['charcoal-trousers','Charcoal trousers','Wool blend · Tailored','bottom','pants','#64665f',4,4],
  ['olive-chinos','Olive chinos','Cotton · Relaxed','bottom','pants','#7a8061',2,2],
  ['cream-trousers','Cream trousers','Cotton · Straight leg','bottom','pants','#c8bea8',2,3],
  ['black-jeans','Black jeans','Denim · Straight leg','bottom','pants','#494a47',2,1],
  ['trench','Classic trench','Cotton · Light layer','outer','coat','#b2a083',2,3],
  ['puffer','Black puffer','Insulated · Cold days','outer','puffer','#303532',5,1],
  ['wool-coat','Camel wool coat','Wool · Winter layer','outer','coat','#9d7b56',5,4],
  ['rain-jacket','Olive rain jacket','Waterproof · Hooded','outer','jacket','#626e54',3,1],
  ['blazer','Charcoal blazer','Wool blend · Structured','outer','blazer','#535650',2,4],
  ['denim-jacket','Denim jacket','Cotton · Everyday','outer','jacket','#607d8c',2,1],
  ['white-sneakers','White sneakers','Leather · Everyday','shoes','sneakers','#e4e0d5',1,1],
  ['grey-runners','Grey runners','Mesh · Walking favourite','shoes','sneakers','#90948c',1,1],
  ['black-boots','Black ankle boots','Leather · Lug sole','shoes','boots','#363934',3,3],
  ['loafers','Brown loafers','Leather · Polished','shoes','loafers','#74523c',1,4]
].map(([id,name,detail,category,shape,color,warmth,formal])=>({id,name,detail,category,shape,color,warmth,formal,image:`assets/${id}.svg`}));
const byId=id=>wardrobe.find(item=>item.id===id);
export function createState(){return {occasion:'shopping',noJeans:false,noSneakers:false,warmer:false,dressy:false,casual:false,excluded:[],weather:0,saved:false,outfit:['cream-knit','relaxed-jeans','trench','white-sneakers']};}
export const weatherOptions=[{temperature:'6°',description:'Cloudy skies',detail:'Feels like 3° · Light wind',tip:'A layer for the walk there.',symbol:'☁'},{temperature:'2°',description:'Rain this afternoon',detail:'Feels like −1° · Wet sidewalks',tip:'Rain-ready for the way home.',symbol:'☂'},{temperature:'−4°',description:'Cold & clear',detail:'Feels like −9° · Brisk wind',tip:'A warm coat earns its place.',symbol:'☀'},{temperature:'22°',description:'Warm & sunny',detail:'Feels like 23° · Gentle breeze',tip:'Keep it light and easy.',symbol:'☀'}];
function pick(state,category,preferred){return preferred.map(byId).find(x=>x&&!state.excluded.includes(x.id)&&(!state.noJeans||!x.id.includes('jeans'))&&(!state.noSneakers||!['white-sneakers','grey-runners'].includes(x.id)))?.id||wardrobe.find(x=>x.category===category&&!state.excluded.includes(x.id)&&(!state.noJeans||!x.id.includes('jeans'))&&(!state.noSneakers||!['white-sneakers','grey-runners'].includes(x.id)))?.id;}
export function selectOutfit(state){
 const formal=state.dressy||(!state.casual&&['date','meeting'].includes(state.occasion));
 const cold=state.weather===2;
 const rainy=state.weather===1;
 const hot=state.weather===3&&!state.warmer;
 const warmDay=state.weather===3;
 const preferences={
  top:hot?(formal?['blue-shirt','black-shirt']:['white-tee','stripe-tee']):cold||rainy||state.warmer&&!warmDay?['navy-sweater','cream-knit','grey-sweatshirt']:warmDay?['cream-knit','stripe-tee']:formal?['cream-knit','black-shirt','blue-shirt']:['cream-knit','grey-sweatshirt'],
  bottom:formal||state.noJeans?(cold?['charcoal-trousers','black-trousers']:['black-trousers','cream-trousers']):['relaxed-jeans','olive-chinos'],
  outer:rainy?['rain-jacket','trench']:cold?(formal?['wool-coat','puffer']:['puffer','wool-coat']):formal?['wool-coat','trench']:['trench','denim-jacket'],
  shoes:rainy||cold?['black-boots','grey-runners']:formal?['loafers','black-boots']:['white-sneakers','grey-runners']
 };
 state.outfit=['top','bottom',...(warmDay?[]:['outer']),'shoes'].map(cat=>pick(state,cat,preferences[cat])).filter(Boolean);state.saved=false;return state.outfit.map(byId);
}
export function outfitItems(state){return state.outfit.map(byId).filter(Boolean);}
function outfitText(state){return outfitItems(state).map(i=>i.name.toLowerCase()).join(', ').replace(/, ([^,]*)$/,' and $1');}
export function respond(text,state){
 const t=text.toLowerCase().replace(/[’']/g,'');
 if(/^(help|what can you do)[?!. ]*$/.test(t))return {text:'Tell me where you’re headed, or ask to change your look. Try “dinner date,” “no jeans,” “something warmer,” “swap the shoes,” or “wearing this.” I’m using a sample wardrobe and sample weather for this demo.'};
 if(/\b(thanks|thank you|love it|perfect)\b/.test(t)&&!/wear|sav/.test(t))return {text:'Anytime. Text “wearing this” to save the look, or tell me what you’d like to change.'};
 if(/\b(wearing this|wear this|save (it|this|outfit)|ill wear|im wearing|lock it in)\b/.test(t)){state.saved=true;return {text:'Saved to your demo outfit journal. Good outfit, one less thing to think about. ✨',saved:true};}
 if(/\b(calendar|schedule)\b/.test(t)&&!/meeting/.test(t))return {text:'Your calendar isn’t connected in this demo. Tell me what you have planned—work, dinner, or a day out—and I’ll style a look from the sample closet.'};
 if(/\b(morning|tomorrow morning)\b/.test(t)&&!/meeting|wear/.test(t))return {text:'For the full product, I could send an optional morning outfit. This browser demo doesn’t schedule texts, but you can ask for an outfit anytime.'};
 const old=[...state.outfit];let recognized=false;let prefix='';
 const newPlan=/\b(eaton|shopping|mall|dinner|date|meeting|office|work|interview|casual day|weekend|brunch)\b/.test(t)&&!/^make|^more|^less/.test(t);
 if(newPlan){state.occasion=/dinner|date/.test(t)?'date':/meeting|office|work|interview/.test(t)?'meeting':'shopping';state.dressy=false;state.casual=false;recognized=true;prefix=state.occasion==='date'?'A little dressed up, still very you.':state.occasion==='meeting'?'For your meeting, I’d keep it polished and easy.':'For Eaton Centre, let’s keep it comfortable for walking and put together.';}
 if(/\b(no|not|without|dont want|anything but|skip|hate|avoid)\b.{0,18}\b(jeans|denim)\b/.test(t)){state.noJeans=true;recognized=true;prefix='Absolutely—keeping denim out of this look.';}
 if(/\b(jeans are (fine|okay|ok)|allow jeans|jeans again|want jeans)\b/.test(t)){state.noJeans=false;recognized=true;prefix='Jeans are back in the mix.';}
 const warmOutside=/\b(warm(?:er)?\s+(?:out|outside|today|weather|day)|(?:its|it is|weather is|outside is|getting)\s+(?:really |pretty |so |much )?warm(?:er)?\b|hot\s*(?:out|outside|today)?|summer)\b/.test(t);
 const coldOutside=/\b(cold(?:er)?\s+(?:out|outside|today)|(?:its|it is|weather is)\s+(?:really |pretty |so )?cold|freezing)\b/.test(t);
 const lighter=/\b(cooler|lighter|too warm|less warm|less layers|fewer layers|too hot)\b/.test(t);
 const addWarmth=/\b(warmer|warmth|cozy|cosy|something warm|warm outfit|warm clothes|keep me warm|im cold|i am cold|feel cold|chilly)\b/.test(t);
 if(warmOutside||lighter){state.warmer=false;state.weather=3;recognized=true;prefix=warmOutside?'Warm out? Let’s lose the coat and keep it light.':'Let’s go lighter.';}
 else if(coldOutside){state.warmer=false;state.weather=2;recognized=true;prefix='Cold outside—let’s layer up for the trip there.';}
 else if(addWarmth){state.warmer=true;recognized=true;prefix='Let’s add some warmth.';}
 if(/\b(dressier|smarter|formal|elegant|polished|fancy)\b/.test(t)){state.dressy=true;state.casual=false;recognized=true;prefix='A little more polished. Got it.';}
 if(/\b(casual|relaxed|comfy|comfortable|less formal)\b/.test(t)){state.casual=true;state.dressy=false;recognized=true;prefix='Let’s make it more relaxed.';}
 if(/\b(rain|raining|wet)\b/.test(t)){state.weather=1;recognized=true;prefix='Let’s make the look rain-ready.';}
 if(/\b(no|without|avoid)\b.{0,10}\b(sneakers|trainers|runners)\b/.test(t)){state.noSneakers=true;recognized=true;prefix='Keeping sneakers out of this look.';}
 if(/\b(swap|change|different|replace|dirty|laundry|unavailable|dont like)\b/.test(t)){
   const category=/shoe|sneaker|runner|boot|loafer/.test(t)?'shoes':/trouser|pant|jean|bottom/.test(t)?'bottom':/coat|jacket|puffer|blazer|layer/.test(t)?'outer':/top|shirt|sweater|knit|tee/.test(t)?'top':null;
   const current=outfitItems(state).find(i=>i.category===category);if(current){state.excluded.push(current.id);recognized=true;prefix=/dirty|laundry/.test(t)?`I’ll leave your ${current.name.toLowerCase()} out for this session.`:`Let’s try a different ${category==='shoes'?'pair':category==='outer'?'layer':category}.`;}
 }
 const named=wardrobe.find(i=>t.includes(i.name.toLowerCase())||t.includes(i.id.replaceAll('-',' ')));
 if(named&&!/no |not |without |dirty|laundry|swap|change|replace|dont/.test(t)){recognized=true;selectOutfit(state);state.outfit=state.outfit.filter(id=>byId(id).category!==named.category);state.outfit.push(named.id);if(named.id.includes('jeans'))state.noJeans=false;state.excluded=state.excluded.filter(id=>id!==named.id);return {text:`Let’s build around your ${named.name.toLowerCase()}. Pair it with your ${outfitItems(state).filter(i=>i.id!==named.id).map(i=>i.name.toLowerCase()).join(', ')}.`,image:true};}
 if(!recognized&&/\b(outfit|what (do|should|can) i wear|style me|pick (me )?(a look|something)|surprise me)\b/.test(t)){recognized=true;prefix='Here’s a look from your closet for today.';}
 if(!recognized)return {text:'I can help with plans and outfit swaps from this sample closet. Try “shopping at Eaton,” “dinner date,” “no jeans,” or “swap my shoes.” If you have a specific piece in mind, use its name from Your closet.'};
 selectOutfit(state);const changes=state.outfit.filter(id=>!old.includes(id));
 if(!newPlan&&!changes.length&&old.length===state.outfit.length)return {text:`${prefix}\n\nThis look still works: your ${outfitText(state)}.`,image:true};
 const why=state.weather===1?'A warm top, rain layer, and closed shoes for the wet trip there.':state.weather===2?'Warm layers for outside, easy to take off when you get indoors.':state.weather===3?(state.warmer?'A knit adds a little warmth without a heavy coat.':'No heavy layers for a warm day.'):(state.warmer?'A warmer knit, keeping the rest of your look easy.':state.occasion==='shopping'?'Comfy for walking, with a layer you can take off indoors.':'A polished look with a coat for the trip there.');
 const remembered=state.noJeans&&!/jean|denim/.test(t)?' Still keeping it denim-free.':'';
 return {text:`${prefix}\n\nYour ${outfitText(state)}.\n\n${why}${remembered}`,image:true};
}
