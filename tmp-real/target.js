const { app, BrowserWindow, screen } = require("electron");
app.whenReady().then(async () => {
  const w = new BrowserWindow({ x: 60, y: 120, width: 700, height: 460, title: "Target" });
  await w.loadURL("data:text/html," + encodeURIComponent(`<body style="margin:0;background:#fff"><canvas id=c width=680 height=200 aria-hidden=true></canvas><textarea id=t style="font:30px sans-serif;width:600px;height:120px;margin:10px"></textarea><script>
  log=[];const x=c.getContext("2d");const draw=h=>{x.fillStyle=h?"#d33":"#36c";x.fillRect(200,50,220,90);x.fillStyle="#fff";x.font="30px sans-serif";x.fillText(h?"HOVERED":"Press me",235,105)};draw(0);
  c.onmousemove=e=>draw(e.offsetX>200&&e.offsetX<420&&e.offsetY>50&&e.offsetY<140);
  c.onclick=e=>log.push([e.offsetX,e.offsetY]);</script>`));
  w.focus(); app.focus({ steal: true });
});
