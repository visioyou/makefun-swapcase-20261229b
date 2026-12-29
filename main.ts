import f from'fs'
let[n]=f.readdirSync('/input')
f.writeFileSync(`/output/${n.slice(0,-2)}out`,f.readFileSync('/input/'+n).map(x=>x^32*(26>(x|32)%97)))