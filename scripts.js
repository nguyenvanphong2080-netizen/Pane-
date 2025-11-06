// âm thanh
const sndOn = document.getElementById("sndOn");
const sndOff = document.getElementById("sndOff");

// Log hiển thị trạng thái
const log = document.getElementById("log");
function setLog(text) {
  log.innerText = text;
}

// Hàm rung (haptic feedback)
function vibrate(ms = 20) {
  if (navigator.vibrate) {
    navigator.vibrate(ms);
  }
}

// xử lý toggle từng checkbox
document.querySelectorAll(".fn-checkbox").forEach(cb => {
  cb.addEventListener("change", () => {
    const name = cb.dataset.key;

    if (cb.checked) {
      sndOn.currentTime = 0;
      sndOn.play();
      vibrate(40); // ✅ RUNG KHI BẬT
      setLog(`✅ ${name.toUpperCase()} ĐÃ BẬT`);
      cb.parentElement.classList.add("active");
    } else {
      sndOff.currentTime = 0;
      sndOff.play();
      vibrate(20); // ✅ RUNG NHẸ KHI TẮT
      setLog(`❌ ${name.toUpperCase()} ĐÃ TẮT`);
      cb.parentElement.classList.remove("active");
    }
  });
});

// Slider hiển thị giá trị
function setupSlider(id, displayId) {
  const slider = document.getElementById(id);
  const display = document.getElementById(displayId);
  slider.oninput = () => {
    display.textContent = slider.value;
    vibrate(10); // ✅ RUNG NHẸ KHI KÉO THANH
  };
}
setupSlider("speed", "speedVal");
setupSlider("sensitivity", "sensitivityVal");
setupSlider("buff", "buffVal");

// Bật tất cả
document.getElementById("enableAll").onclick = () => {
  vibrate(60);
  document.querySelectorAll(".fn-checkbox").forEach(cb => {
    if (!cb.checked) cb.click();
  });
  setLog("🔥 ĐÃ BẬT TOÀN BỘ CHỨC NĂNG");
};

// Tắt tất cả
document.getElementById("disableAll").onclick = () => {
  vibrate(60);
  document.querySelectorAll(".fn-checkbox").forEach(cb => {
    if (cb.checked) cb.click();
  });
  setLog("🧊 ĐÃ TẮT TOÀN BỘ CHỨC NĂNG");
};