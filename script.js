function handleGetFormData() {
  return {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    city: document.getElementById("city").value,
    zipCode: document.getElementById("zip-code").value,
    status: document.getElementById("status").checked,
  };
}

function isNumber(string) {
  return !isNaN(string);
}

function checkboxIsChecked() {
  return document.getElementById("status").checked;
}

function validateFormData(formData) {
  return formData !== null && isNumber(formData.zipCode) && checkboxIsChecked();
}

function submit(event) {
  if (event) event.preventDefault();
  const formData = handleGetFormData();
  const warning = document.getElementById("warning");
  if (!validateFormData(formData)) {
    warning.textContent = "Periksa form anda sekali lagi";
  } else {
    warning.textContent = "";
    alert("Laporan berhasil dikirim. Terima kasih atas kepedulian Anda!");
    document.getElementById("report-form").reset();
  }
}

document.getElementById("report-form").onsubmit = submit;
