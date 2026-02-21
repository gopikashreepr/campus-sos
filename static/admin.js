let previousActiveIds = new Set();

async function getJSON(url) {
  const res = await fetch(url);
  return res.json();
}

async function patchJSON(url, body) {
  const res = await fetch(url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

function fmtTime(iso) {
  if (!iso) return "-";
  return new Date(iso).toLocaleString();
}

async function setStatus(id, status) {
  await patchJSON(`/api/alerts/${id}`, { status });
  await refresh();
}

function playAlertSound() {
  const audio = document.getElementById("alertSound");
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {
    // Autoplay might be blocked until user clicks once on the page.
  });
}

async function refresh() {
  const out = await getJSON("/api/alerts");
  if (!out.ok) return;

  const alerts = out.alerts;
  const tbody = document.getElementById("alertsBody");
  tbody.innerHTML = "";

  let activeCount = 0;
  const currentActiveIds = new Set();

  for (const a of alerts) {
    const isActive = a.status !== "RESOLVED";
    if (isActive) {
      activeCount++;
      currentActiveIds.add(a.id);
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${fmtTime(a.createdAt)}</td>
      <td>${(a.studentName || "-")} <div class="tiny">${a.studentId || ""}</div></td>
      <td>${a.type || "-"}</td>
      <td>
        ${a.location || "-"}
        <div class="tiny">${a.guidance || ""}</div>
      </td>

      <td><span class="badge ${String(a.priority).toLowerCase()}">${a.priority || "-"}</span></td>
      <td><span class="badge">${a.status || "-"}</span></td>
      <td>
        <button class="btn" ${a.status === "ACKNOWLEDGED" || a.status === "RESOLVED" ? "disabled" : ""} onclick="setStatus('${a.id}', 'ACKNOWLEDGED')">Acknowledge</button>
        <button class="btn" ${a.status === "RESOLVED" ? "disabled" : ""} onclick="setStatus('${a.id}', 'RESOLVED')">Resolve</button>
      </td>
    `;
    tbody.appendChild(tr);
  }

  document.getElementById("total").textContent = alerts.length;
  document.getElementById("active").textContent = activeCount;

  // 🔔 Beep only when a NEW active alert appears
  let hasNewActive = false;
  for (const id of currentActiveIds) {
    if (!previousActiveIds.has(id)) {
      hasNewActive = true;
      break;
    }
  }
  if (hasNewActive) playAlertSound();

  previousActiveIds = currentActiveIds;
}

window.setStatus = setStatus;

refresh();
setInterval(refresh, 3000);
