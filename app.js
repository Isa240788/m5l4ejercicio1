'use strict';

/* ===================== 1. VALIDACIÓN DE NÚMERO ===================== */

function validarNumero(valor, callback) {
  const numero = Number(valor);

  if (valor !== "" && !isNaN(numero)) {
    callback(true, numero);
  } else {
    callback(false, null);
  }
}

document.getElementById("form-validar").addEventListener("submit", (event) => {
    event.preventDefault(); // ⛔ evita recarga

    const valor = document.getElementById("numero-validar").value;
    const resultado = document.getElementById("resultado-validar");

    validarNumero(valor, (esValido, numero) => {
      if (esValido) {
        resultado.textContent = `✅ El número ${numero} es válido`;
      } else {
        resultado.textContent = "❌ Ingresa un número válido";
      }
    });
});



/* ===================== 2. IMPARES + ESPERA ===================== */

function calcular_y_avisar_despues(numero, callback) {
  let suma = 0;

  for (let i = 1; i <= numero; i++) {
    if (i % 2 !== 0) suma += i;
  }

  setTimeout(() => {
    callback(suma);
  }, 5000);
}

// formulario
document.getElementById("form-impares").addEventListener("submit", e => {
  e.preventDefault();

  const numero = Number(document.getElementById("numero-impares").value);
  const resultado = document.getElementById("resultado-impares");

  resultado.textContent = "⏳ Calculando... espera 5 segundos";

  calcular_y_avisar_despues(numero, suma => {
    resultado.textContent =
      `✅ El valor de la sumatoria es ${suma}. Este resultado se obtuvo hace 5 segundos`;
  });
});

/* ===================== 3. SUMATORIAS SUCESIVAS ===================== */

function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
  let resultado = 0;

  for (let i = 1; i <= numero; i++) {
    resultado += (i * (i + 1)) / 2;
  }

  if (resultado < 1000) {
    callback(resultado);
  } else {
    callback_error(resultado);
  }
}

// formulario
document.getElementById("form-sucesivas").addEventListener("submit", e => {
  e.preventDefault();

  const numero = Number(document.getElementById("numero-sucesivas").value);
  const salida = document.getElementById("resultado-sucesivas");

  calcular_y_avisar_dependiendo(numero, resultado => {
      salida.textContent =
        `✅ Las sumatorias sucesivas de ${numero} es ${resultado}`;
    },
    resultado => {
      salida.textContent =
        `⚠️ Resultado ${resultado}. El número sobrepasa el objetivo de la función`;
    }
  );
});
