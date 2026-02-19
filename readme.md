# 📘 Trabajo: Callbacks en JavaScript

## 🧠 Descripción general

Este proyecto tiene como objetivo comprender y aplicar el uso de **callbacks en JavaScript**, utilizando formularios HTML y manejo de eventos para evitar funciones bloqueantes como `prompt()`.

Se trabajan distintos escenarios donde una función principal delega acciones a una o más funciones callback dependiendo del resultado de la lógica ejecutada.

---

## 🎯 Objetivos

* Comprender qué es un callback y cómo se utiliza
* Aplicar callbacks en funciones personalizadas
* Manejar eventos de formularios (`submit`)
* Validar datos ingresados por el usuario
* Separar lógica de negocio y manipulación del DOM

---

## 🧩 Contenidos implementados

### 1️⃣ Validación de números

Se implementa una función que valida si el valor ingresado por el usuario es un número válido. Dependiendo del resultado, se ejecuta un callback que muestra el mensaje correspondiente en pantalla.

**Conceptos aplicados:**

* Callbacks
* Eventos de formulario
* Validación con `Number()` y `isNaN()`
* Uso de `event.preventDefault()`

---

### 2️⃣ Sumatorias sucesivas con callbacks múltiples

Se desarrolla una función que calcula una sumatoria sucesiva y, dependiendo del valor final, ejecuta uno de dos callbacks:

* Callback de éxito (resultado bajo el umbral)
* Callback de advertencia (resultado sobre el umbral)

Esto permite manejar distintos resultados esperados sin utilizar excepciones.

**Conceptos aplicados:**

* Callbacks múltiples
* Lógica condicional (`if / else`)
* Separación de responsabilidades

---

## ❓ ¿Por qué no se utiliza `prompt()`?

Se evita el uso de `prompt()` ya que bloquea la ejecución del navegador y no ofrece una buena experiencia de usuario. En su lugar, se utilizan formularios HTML y eventos para una interacción más fluida y profesional.

---

## ⚠️ Uso de `if` vs `try/catch`

* `if / else`: se utiliza para manejar decisiones lógicas esperadas
* `try / catch`: se reserva para errores reales de ejecución

En este proyecto se prioriza el uso de `if` ya que los escenarios evaluados forman parte del flujo normal del programa.

---

## 🛠 Tecnologías utilizadas

* HTML5
* JavaScript (ES6)
* DOM API

---

## 📌 Conclusión

Este trabajo permite comprender el uso práctico de callbacks en JavaScript, aplicándolos en situaciones reales con formularios y eventos. El enfoque prioriza claridad, buenas prácticas y separación de responsabilidades.

---

✨ *Proyecto con fines educativos.*
