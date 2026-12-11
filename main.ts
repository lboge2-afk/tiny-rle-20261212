f=require('fs'),i=f.readdirSync('/input')[0],t=''+f.readFileSync('/input/'+i)
f.writeFileSync('/output/'+i.slice(0,-2)+'out',t.replace(/^\d+\n|([A-Z])\1*/g,(m,c)=>c?m.length+c:''))