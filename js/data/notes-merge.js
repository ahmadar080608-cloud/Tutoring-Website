/* Merge NOTES into topic objects: x always; ex / mis / an only where the topic has none */
(function(){const N=window.NOTES||{},S=window.SUBJECTS;for(const s in S)for(const l in S[s].levels)for(const u of S[s].levels[l].units)for(const t of u.topics){const n=(N[s]||{})[t.id];if(!n)continue;if(n.x)t.x=n.x;["ex","mis","an"].forEach(k=>{if(n[k]&&!t[k])t[k]=n[k];});}})();
