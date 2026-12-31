// Catch Up in Big Punchy 0.7.0+: S3 this week as spreadsheet rows, S17 a Paycom PDF shared from the Share menu (the
// offline helper takes the POST, the app loads the file), S2 snapshot.
// Run: node timecard-balancer/claude/check-small.js <timecard-balancer folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9370, WEB = 8816;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });

(async () => {
  await new Promise(r => srv.listen(WEB, r));
  fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1800, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  const card = t => t[0]=='#'?`document.querySelector(${JSON.stringify(t)})`:`[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('h3')?.textContent.replace(/^!/,'').startsWith(${JSON.stringify(t)}))`;
  // Screenshot of one card, found by its heading
  const shot = async (t, name) => { const b = await ev(`(()=>{const c=${card(t)};if(!c)return null;scrollTo(0,0);const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    if (!b) { ok(false, "card for screenshot: " + t); return; }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const open = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1200);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app .card')`).catch(() => false)); i++) await sleep(250); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await open();
  await ev(`S.set.theme='light';S.set.lastBk=Date.now();save();R()`);

  // S3: this week as spreadsheet rows
  const today = await ev(`tdy()`);
  await ev(`(()=>{const W=S.weeks[weekStart(tdy())];W.days[addDays(weekStart(tdy()),1)]={in:'07:58',lout:'12:00',lin:'12:30',out:'16:45'};W.days[addDays(weekStart(tdy()),2)]={in:null,lout:null,lin:null,out:null,holiday:true};save();R()})()`);
  const rows = await ev(`JSON.stringify(weekRows(weekStart(tdy())))`), R0 = JSON.parse(rows);
  ok(R0.length === (await ev(`S.set.days`)), "one row per workday: " + R0.length);
  ok(R0[0][0] === (await ev(`addDays(weekStart(tdy()),1)`)) && R0[0][1] === "Monday" && R0[0][2] === "07:58" && R0[0][5] === "16:45" && R0[0][7] === 8.28, "Monday's punches and 8.28 punched hours: " + JSON.stringify(R0[0]));
  ok(R0[1][6] === "Holiday" && R0[1][7] === 0, "Tuesday shows Holiday: " + JSON.stringify(R0[1]));
  const mondayPast = R0[0][0] < today;
  ok(mondayPast ? (R0[0][9] === 8.28 && R0[0][10] === 497 - (await ev(`Math.round(S.set.target/S.set.days)`))) : R0[0][9] === 8.28, "Monday's counted hours and over or under: " + R0[0][9] + " / " + R0[0][10]);
  ok(R0.some(r => r[6] === "Not finished" && r[9] === "") || !R0.some(r => r[0] > today), "an unfinished day has no counted hours yet");
  await ev(`T='more';R()`);
  ok(await ev(`!!document.querySelector('[data-a="weekCsv"]')`), "Settings has Download this week as a spreadsheet");
  await ev(`T='week';R()`);

  // S17: a PDF shared from another app. The offline helper has to be in charge first.
  await ev(`navigator.serviceWorker.ready.then(()=>1)`);
  await send("Page.reload"); await sleep(1500);
  for (let i = 0; i < 20 && !(await ev(`!!navigator.serviceWorker.controller`).catch(() => false)); i++) await sleep(250);
  ok(await ev(`!!navigator.serviceWorker.controller`), "the offline helper controls the page");
  const man = await ev(`fetch('manifest.webmanifest').then(r=>r.json()).then(j=>JSON.stringify(j.share_target))`);
  ok(/"method":"POST"/.test(man) && /application\/pdf/.test(man), "the manifest offers Big Punchy in the Share menu for PDFs");
  // What Android does on Share: POST the file as multipart form data to the share_target action
  await ev(`(async()=>{const b=await (await fetch('samples/sample-timesheet.pdf')).blob(),dt=new DataTransfer();dt.items.add(new File([b],'sample-timesheet.pdf',{type:'application/pdf'}));
   const f=document.createElement('form');f.method='POST';f.enctype='multipart/form-data';f.action='./?share-target';const i=document.createElement('input');i.type='file';i.name='pdf';f.appendChild(i);i.files=dt.files;document.body.appendChild(f);f.submit();return 1})()`);
  await sleep(2500);
  for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S`).catch(() => false)); i++) await sleep(250);
  let msg = "";
  for (let i = 0; i < 30; i++) { msg = await ev(`document.getElementById('toast')?.textContent||''`).catch(() => ""); if (/from the PDF|no days from this week|timesheet rows/.test(msg)) break; await sleep(300); }
  ok(/from the PDF|no days from this week/.test(msg), "the shared PDF was read (the sample is from another week, so it may say so): " + msg);
  ok((await ev(`location.search`)) === "", "the address is clean again (no ?shared=1)");
  ok((await ev(`caches.open('punchy-share').then(c=>c.match('shared-pdf')).then(r=>!r)`)), "the shared copy is removed once read");
  // A non-PDF shared by mistake
  await ev(`caches.open('punchy-share').then(c=>c.put('shared-pdf',new Response('hello',{headers:{'content-type':'text/plain','x-name':'notes.txt'}})))`);
  await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/?shared=1` }); await sleep(1500);
  for (let i = 0; i < 20; i++) { msg = await ev(`document.getElementById('toast')?.textContent||''`).catch(() => ""); if (msg) break; await sleep(250); }
  ok(/isn’t a PDF/.test(msg), "a file that isn't a PDF is turned away kindly: " + msg);

  // S2 snapshot of the week
  await ev(`T='week';DLG=null;R()`); await sleep(900);
  ok(await ev(`(()=>{const q=JSON.parse(localStorage.getItem('punchy-v1-snap')||'null');return !!q&&q.v==document.querySelector('.ver').textContent&&!!q.h.app})()`), "week snapshot saved with this version");

  await size(320);
  for (const t of ["week", "more"]) { await ev(`T='${t}';R()`); await sleep(150);
    const w = await ev(`document.documentElement.scrollWidth`); ok(w <= 320, `${t}: no sideways scroll at 320 px (${w})`); }
  await ev(`T='more';R()`); await sleep(150);
  await shot("#app .card:has([data-a=\"weekCsv\"])", "backup-320");
  await ev(`T='week';R()`);

  ws.close(); ed.kill(); srv.close();
  console.log(fails ? `Verdict: FAIL (${fails})` : "Verdict: ALL PASS");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log("Verdict: FAIL " + e.message); process.exit(1); });
