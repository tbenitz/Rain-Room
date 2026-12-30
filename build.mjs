// Maintainers only. The repository includes the built client.
import {build} from 'esbuild'
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
const common={entryPoints:['src/main.js'],bundle:true,minify:true,target:'chrome110',legalComments:'eof',write:false}
const site=await build({...common,outfile:'room.js',loader:{'.jpg':'file','.webp':'file'},assetNames:'assets/surfaces/[name]'})
writeFileSync('room.js',site.outputFiles.find(f=>f.path.endsWith('room.js')).contents)
if(process.argv.includes('--offline')){
 const app=await build({...common,loader:{'.jpg':'dataurl','.webp':'dataurl'}})
 const files={}
 for(const [dir,format] of [['audio','audio/ogg'],['light','application/octet-stream']]){
  for(const file of readdirSync('assets/'+dir))
   files[file]='data:'+format+';base64,'+readFileSync('assets/'+dir+'/'+file).toString('base64')
 }
 let html=readFileSync('index.html','utf8')
 const js='window.roomFiles='+JSON.stringify(files)+';'+app.outputFiles[0].text
 html=html.replace('<link rel="stylesheet" href="./room.css">',()=>'<style>'+readFileSync('room.css','utf8')+'</style>')
 html=html.replace('<script defer src="./room.js"></script>',()=>'<script>'+js.replaceAll('</script','<\\/script')+'</script>')
 const credits=readFileSync('vendor/THREE-LICENSE.txt','utf8')+'\n'+readFileSync('CREDITS.md','utf8')
 writeFileSync('Rain-Room-Offline.html',html+'\n<!--'+credits.replaceAll('--','—')+'-->\n')
}
