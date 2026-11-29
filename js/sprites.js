/* Sprite karakter dari assets/characters. Bila gambar gagal dimuat, game otomatis memakai gambar vektor bawaan. */
const IMG={};
const BSP={r:'09_red_bird_variant',b:'03_blue_bird',y:'02_yellow_bird',k:'04_black_bird',w:'08_white_bird_variant',o:'10_orange_bird',i:'12_ice_blue_bird',f:'14_fire_red_bird'};
const PGS=[['01_basic_pig','06_glasses_pig','07_mustache_pig','09_king_pig_variant','11_bandana_pig'],['05_construction_pig','11_bandana_pig','03_helmet_pig','15_top_hat_pig','08_pirate_pig'],['03_helmet_pig','12_armored_helmet_pig','08_pirate_pig','04_chef_pig','15_top_hat_pig'],['12_armored_helmet_pig','14_armored_pig','13_crate_pig','03_helmet_pig','10_strong_pig']];
const BT=Object.fromEntries(Object.entries(BC).map(([k,v])=>[v,k]));
function ld(k,p){const i=new Image();i.src='assets/characters/'+p+'.png';IMG[k]=i}
for(const t in BSP)ld('b'+t,'birds/birds_'+BSP[t]);
new Set([...PGS.flat(),'10_strong_pig','17_boss_armored_pig','02_king_pig']).forEach(n=>ld('p'+n,'pigs/pigs_'+n));
function pigKey(b){if(mode!='game')return '02_king_pig';const w=((lv-1)/10|0)%10;if(b.r>20)return w<5?'10_strong_pig':w<9?'17_boss_armored_pig':'02_king_pig';return PGS[[0,0,1,1,2,2,2,3,3,3][w]][(b.id||0)%5]}
const ok=im=>im&&im.complete&&im.naturalWidth;
