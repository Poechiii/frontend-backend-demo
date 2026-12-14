const button = document.querySelector('#load-message');
const message = document.querySelector('#message');

button.addEventListener('click', async () => {
  button.disabled = true;
  message.textContent = 'กำลังเรียก Backend…';
  try {
    const response = await fetch('/api/hello');
    if (!response.ok) throw new Error('Request failed');
    const data = await response.json();
    message.textContent = data.message;
  } catch {
    message.textContent = 'เรียก Backend ไม่สำเร็จ ลองใหม่อีกครั้ง';
  } finally {
    button.disabled = false;
  }
});
