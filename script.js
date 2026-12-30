const STYLES={
Ancient:{a:["Aza","Bel","Cor","Dra","Eld","Fen","Gal","Hel","Ith","Kor","Lor","Mor","Nar","Ost","Rav","Syl","Thal","Vor","Zar"],b:["ath","dor","gorn","ith","mir","nor","rax","thos","vane","zar","drak","fyr"],t:["the Old One","Keeper of Embers","Warden of the Deep","the First Flame","Guardian of Ruins"]},
Fierce:{a:["Blaz","Crim","Dusk","Fang","Grim","Hell","Iron","Jaw","Karg","Razor","Scar","Storm","Thorn","Venom","War"],b:["claw","fang","fire","jaw","maw","rend","scar","talon","wing","bite"],t:["the Merciless","Breaker of Shields","Terror of the Skies","the Unchained","Devourer of Armies"]},
Elemental:{a:["Aqua","Cinder","Ember","Frost","Gale","Lava","Mist","Quake","River","Solar","Tempest","Tide","Volt","Zephyr"],b:["born","crest","fall","flare","flow","gust","shard","song","spire","wave"],t:["Child of the Storm","Heart of the Volcano","Voice of the River","Crown of Frost","Spark of Dawn"]},
Cute:{a:["Bub","Coco","Dodo","Fifi","Gigi","Lulu","Mimi","Nono","Pip","Poppy","Tutu","Waffle","Yoyo","Ziggy"],b:["bean","bun","cake","drop","mallow","muffin","pea","pie","puff","snack"],t:["the Tiny","Snuggler of Blankets","Collector of Socks","the Brave Little One","Guardian of Snacks"]}};
let style="Ancient",favs=JSON.parse(localStorage.getItem("dragonFavs")||"[]");
const $=id=>document.getElementById(id);const pick=a=>a[Math.floor(Math.random()*a.length)];
function drawStyles(){$("styles").innerHTML=Object.keys(STYLES).map(s=>'<button class="chip '+(s===style?"on":"")+'" data-s="'+s+'">'+s+'</button>').join("");
document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{style=b.dataset.s;drawStyles();gen()})}
function gen(){const s=STYLES[style],seen=new Set(),out=[];while(out.length<12){const name=pick(s.a)+pick(s.b);if(seen.has(name))continue;seen.add(name);out.push(name+", "+pick(s.t))}
$("names").innerHTML=out.map(n=>'<div class="item" style="margin:0"><b>'+n+'</b><p class="muted">'+style+' dragon</p><button class="ghost" data-fav="'+n.replace(/"/g,"&quot;")+'">Save favourite</button></div>').join("");
document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{if(!favs.includes(b.dataset.fav)){favs.push(b.dataset.fav);localStorage.setItem("dragonFavs",JSON.stringify(favs));drawFavs()}$("msg").textContent="Saved: "+b.dataset.fav})}
function drawFavs(){$("favs").innerHTML=favs.length?favs.map((f,i)=>'<div class="item"><b>'+f+'</b> <button class="ghost" data-rm="'+i+'" style="float:right">Remove</button></div>').join(""):'<p class="muted">No favourites yet - generate names and save the best ones.</p>';
document.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{favs.splice(+b.dataset.rm,1);localStorage.setItem("dragonFavs",JSON.stringify(favs));drawFavs()})}
$("gen").onclick=gen;
$("copyFav").onclick=async()=>{if(!favs.length){$("msg").textContent="Save a favourite first.";return}try{await navigator.clipboard.writeText(favs.join("\n"));$("msg").textContent="Favourites copied."}catch(e){$("msg").textContent="Copy blocked by the browser."}};
drawStyles();gen();drawFavs();
