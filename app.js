const STORAGE_KEY = 'community_test_records_v1';

function getRecords() {
  return JSON.parse(
    localStorage.getItem(STORAGE_KEY) || '[]'
  );
}

function saveRecord(data) {
  const records = getRecords();
  const amount = Number(data.amount);

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error('請輸入正確金額');
  }

  const record = {
    id: crypto.randomUUID(),
    type: data.type,
    date: data.date,
    household: data.household || '',
    month: data.month || '',
    item: data.item || '',
    amount: amount,
    note: data.note || '',
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  records.push(record);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(records)
  );

  return record;
}

function pendingCount() {
  return getRecords().filter(
    record => record.status === 'pending'
  ).length;
}

function deleteLocalRecord(id) {
  const records = getRecords().filter(
    record => record.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(records)
  );
}

function updateNetworkStatus() {
  const el = document.getElementById('status');

  if (!el) return;

  el.textContent = navigator.onLine
    ? '🟢 網路已連線'
    : '🟠 目前離線中';

  el.className = navigator.onLine
    ? 'online'
    : 'offline';
}

window.addEventListener(
  'online', updateNetworkStatus
);

window.addEventListener(
  'offline', updateNetworkStatus
);
