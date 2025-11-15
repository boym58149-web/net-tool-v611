let authKey = null;

function auth() {
  const key = document.getElementById("key").value;
  fetch("/auth", { method: "POST", body: "key=" + key })
    .then(r => r.json())
    .then(d => {
      if (d.success) {
        authKey = key;
        document.getElementById("authBox").style.display = "none";
        document.getElementById("attackPanel").style.display = "block";
        document.getElementById("authMsg").innerHTML = `<span style="color:#0f0">KEY ACTIVATED: ${d.plan}</span>`;
        setInterval(updateStatus, 1000);
      } else {
        document.getElementById("authMsg").innerHTML = `<span style="color:#f00">${d.msg}</span>`;
      }
    });
}

function launch() {
  const data = {
    key: authKey,
    target: document.getElementById("target").value,
    port: document.getElementById("port").value,
    duration: document.getElementById("duration").value,
    method: document.getElementById("method").value
  };
  fetch("/attack", { method: "POST", body: new URLSearchParams(data) })
    .then(r => r.json())
    .then(d => {
      document.getElementById("attackMsg").innerHTML = d.success
        ? `<span style="color:#0f0">FLOOD LAUNCHED: ${d.id}</span>`
        : `<span style="color:#f00">${d.msg}</span>`;
    });
}

function updateStatus() {
  fetch("/status").then(r => r.json()).then(attacks => {
    const status = document.getElementById("status");
    status.innerHTML = attacks.map(a =>
      `<div style="margin:5px 0; padding:10px; background:rgba(0,255,0,0.1); border-left:4px solid #0f0">
        [${a.id}] ${a.target}:${a.port} | ${a.method} | ${a.status} | ${a.remain}s
      </div>`
    ).join("") || "<div style='color:#666'>NO ACTIVE ATTACKS</div>";
  });
}