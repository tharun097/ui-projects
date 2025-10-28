var loc=require("path");
for(var obj in loc){
    console.log(obj);
}

/* Members
  resolve
normalize
isAbsolute
join
relative
toNamespacedPath
dirname
basename
extname
format
parse
sep
delimiter
win32
posix
_makeLong */

var location="C:\\Users\\HP\\Desktop\\UI-pro\\public\\images\\bag.jpg";
var file=loc.extname(location);
if(file=='.jpg' || file=='.png'){
    console.log(`File Uploaded Successfully...!\n${loc.sep}\n`);
}else{
    console.log(`You file doesn't supported\nYou're uploaded ${file} type`);
}