document.addEventListener('DOMContentLoaded', function () {
  const btn = document.querySelector('.submit-btn');
  const inputs = document.querySelectorAll('.user-data');
  const form = document.querySelector('form');
  const modal = document.getElementById('jsonModal');
  const jsonOutput = document.getElementById('jsonOutput');
  const closeModalBtn = document.getElementById('closeModal');
  const jsonButtonsContainer = document.getElementById('jsonButtons');

  // Habilitar/deshabilitar botón
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      const enable = Array.from(inputs).every(
        (i) => i.value.trim().length >= 3
      );
      btn.disabled = !enable;

      btn.classList.toggle('activeBtn', enable);
      btn.classList.toggle('disabledBtn', !enable);
    });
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
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      form.reset();
      jsonOutput.textContent = '';
      jsonButtonsContainer.innerHTML = '';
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
