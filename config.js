// 若未來重新部署 GAS 產生新網址，只需修改這裡
window.GAS_API_URL = 'https://script.google.com/macros/s/AKfycbx94SMpIw928MsqZh1ZXUJs3PPUHgkEpel0oJx4I9AgXU7_OtIU2rCboQT4hj56mQoT8Q/exec';

window.callGasApi = async function callGasApi(action, args = []) {
  const res = await fetch(window.GAS_API_URL, {
    method: 'POST',
    credentials: 'omit',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, args })
  });
  if (!res.ok) {
    throw new Error('伺服器回應錯誤（HTTP ' + res.status + '）');
  }
  const json = await res.json();
  if (!json || !json.ok) {
    throw new Error((json && json.error) || '連線失敗');
  }
  return json.data;
};
