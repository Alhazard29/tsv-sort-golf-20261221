f=require('fs'),[d]=f.readdirSync('/input'),f.writeFileSync('/output/'+d.slice(0,-2)+'out',(''+f.readFileSync('/input/'+d)).match(/.+/g).map((r,i)=>[r.replace(/\d+/g,m=>m.padStart(99,0)).split`	`[1]+`
`,i+1e4,r]).sort().map(x=>x[2]+`
`).join``)