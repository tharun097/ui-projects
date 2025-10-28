var op=require("os");
for(var obj in op){
    console.log(obj);
}
/*
  os members below
*/
//arch-availableParallelism-cpus-endianness-freemem-getPriority-homedir-hostname-loadavg-networkInterfaces-platform-release-setPriority-tmpdir-totalmem-type-userInfo-uptime-version-machine-constants-EOL-devNull

console.log(`OS architecture:${op.arch()}\nCPU arch:${op.cpus().map((li)=>{console.log(li)})}\nHostName:${op.hostname}\nPlatform:${op.platform()}\nFree Memory:${op.freemem()}\nTotal Memory:${op.freemem()}\nUser Info:${op.userInfo().username}`);

