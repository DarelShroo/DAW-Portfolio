document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.submit-btn');
  const inputs = document.querySelectorAll('.user-data');
  const form = document.querySelector('#contactForm');
  const modal = document.getElementById('jsonModal');
  const jsonOutput = document.getElementById('jsonOutput');
  const closeModalBtn = document.getElementById('closeModal');
  const jsonButtonsContainer = document.getElementById('jsonButtons');

  // Función para validar un email
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validar todos los inputs y el checkbox
  const validateForm = () => {
    const isValid = Array.from(inputs).every((input) => {
      if (input.type === 'checkbox') {
        return input.checked;
      }
      if (input.type === 'email') {
        return isValidEmail(input.value) && input.value.trim().length >= 3;
      }
      if (input.tagName === 'TEXTAREA') {
        return input.value.trim().length >= 10;
      }
      if (input.type === 'text') {
        const pattern = new RegExp(input.getAttribute('pattern'));
        return pattern.test(input.value) && input.value.trim().length >= 2;
      }
      return false;
    });

    btn.disabled = !isValid;
    btn.classList.toggle('activeBtn', isValid);
    btn.classList.toggle('disabledBtn', !isValid);
  };

  // Escuchar cambios en los inputs
  inputs.forEach((input) => {
    input.addEventListener('input', validateForm);
    if (input.type === 'checkbox') {
      input.addEventListener('change', validateForm);
    }
  });

  // Enviar formulario y mostrar modal
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData(form);
    try {
      const res = await fetch('form_handler.php', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!data.success) {
        alert('Errores: ' + JSON.stringify(data.errors, null, 2));
        return;
      }
      modal.style.display = 'block';
      renderJsonButtons(data.data);
    } catch (err) {
      alert('Error al enviar formulario: ' + err.message);
    }
  });

  // Cerrar modal
  closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    form.reset();
    jsonOutput.textContent = '';
    jsonButtonsContainer.innerHTML = '';
    validateForm();
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      form.reset();
      jsonOutput.textContent = '';
      jsonButtonsContainer.innerHTML = '';
      validateForm();
    }
  });

  function renderJsonButtons(data) {
    const jsonTypes = {
      'JSON Estándar': JSON.stringify(data, null, 2),
      'JSON con comillas simples': JSON.stringify(data, null, 2).replace(
        /"/g,
        "'"
      ),
      'JSON sin comillas en claves': JSON.stringify(data, null, 2).replace(
        /"(\w+?)":/g,
        '$1:'
      ),
      'JSON Minificado': JSON.stringify(data),
      'JSON Legible': JSON.stringify(data, null, 4),
      'JSONC (con comentarios)': `// Información de contacto\n${JSON.stringify(data, null, 2)}`,
      'JSON con comas finales': JSON.stringify(data, null, 2).replace(
        /}$/,
        ' ,}'
      ),
      'JSON Array': JSON.stringify([data], null, 2),
      'JSON Multi-line Strings': JSON.stringify(
        { ...data, mensaje: data.mensaje.replace(/\n/g, '\\n') },
        null,
        2
      ),
      'JSON con Unicode Escapado': JSON.stringify(data).replace(
        /[\u007F-\uFFFF]/g,
        (c) => '\\u' + ('0000' + c.charCodeAt(0).toString(16)).slice(-4)
      ),
    };

    jsonButtonsContainer.innerHTML = '';
    for (const [key, value] of Object.entries(jsonTypes)) {
      const button = document.createElement('button');
      button.textContent = key;
      button.addEventListener('click', () => {
        jsonOutput.textContent = value;
      });
      jsonButtonsContainer.appendChild(button);
    }
  }
});
