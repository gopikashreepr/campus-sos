async function postJSON(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(body)
  });
  return res.json();
}

async function getJSON(url) {
  const res = await fetch(url);
  return res.json();
}

function qs(id) { return document.getElementById(id); }
navigator.geolocation.getCurrentPosition(pos => {
  payload.lat = pos.coords.latitude;
  payload.lng = pos.coords.longitude;
});


async function sendSOS() {
  const payload = {
    studentName: qs("studentName").value,
    studentId: qs("studentId").value,
    type: qs("type").value,
    location: qs("location").value,
    message: qs("message").value
  };

  const resultBox = qs("result");
  resultBox.textContent = "Sending alert…";

  const out = await postJSON("/api/alert", payload);

  if (!out.ok) {
    resultBox.textContent = "❌ " + out.error;
    resultBox.className = "result bad";
    return;
  }

  resultBox.className = "result good";
  resultBox.innerHTML = `✅ Alert sent! Priority: <b>${out.priority}</b><br/>
    Track: <a href="/track/${out.alertId}">${out.alertId}</a>`;
}

async function trackAlert(alertId) {
  const aid = document.getElementById("aid");
  const statusBox = document.getElementById("statusBox");
  const details = document.getElementById("details");

  if (aid) aid.textContent = alertId;

  async function refresh() {
    const out = await getJSON(`/api/alerts/${alertId}`);
    if (!out.ok) {
      statusBox.textContent = "Not found";
      return;
    }
    const a = out.alert;
    statusBox.textContent = `Status: ${a.status}`;
    statusBox.className = "status " + a.status.toLowerCase();
    details.textContent = `${a.type} • ${a.location} • Priority ${a.priority}`;
  }

  await refresh();
  setInterval(refresh, 3000);
}

// Wire up student page
const sosBtn = document.getElementById("sosBtn");
if (sosBtn) sosBtn.addEventListener("click", sendSOS);

// Wire up track page
if (typeof ALERT_ID !== "undefined") {
  trackAlert(ALERT_ID);
}
