/* Operació Solstici — motor supervitaminado (extra opcional)
   Afegeix aquest fitxer DESPRÉS d'app.js. Reutilitza la pàgina i l'estat
   que ja has construït: llegeix els panells del DOM i afegeix un tauler
   visual, animacions i avisos. No toca cap funció del teu app.js.

   Respecta les normes de la pràctica: sense POO, sense fetch, sense async,
   sense mòduls, sense map/filter/reduce/sort i sense innerHTML. */

(function () {
  "use strict";

  const motor = {
    hud: null,
    percent: null,
    nivell: null,
    detall: null,
    barra: null,
    districtes: null,
    toast: null,
    temporitzadorToast: null,
    toastPendent: null
  };

  function crearElement(etiqueta, classe, text) {
    const element = document.createElement(etiqueta);
    if (classe) {
      element.className = classe;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function llegirText(selector) {
    const element = document.querySelector(selector);
    if (!element) {
      return "";
    }
    return element.textContent.trim();
  }

  function llegirNombre(selector) {
    const valor = Number(llegirText(selector));
    if (Number.isNaN(valor)) {
      return 0;
    }
    return valor;
  }

  function crearHud() {
    const hud = crearElement("aside", "motor-hud");
    hud.id = "motorHud";
    hud.setAttribute("aria-label", "Resum visual de la nit");

    const anell = crearElement("div", "motor-hud__anell");
    anell.setAttribute("aria-hidden", "true");
    const percent = crearElement("span", "", "0%");
    anell.appendChild(percent);

    const info = crearElement("div", "motor-hud__info");
    info.appendChild(crearElement("p", "motor-hud__etiqueta", "Vista augmentada · centre de comandament"));
    const nivell = crearElement("p", "motor-hud__nivell", "Guàrdia iniciada");
    const detall = crearElement("p", "motor-hud__detall", "0 de 18 cartes enllestides");
    const barra = crearElement("div", "motor-hud__barra");
    barra.setAttribute("aria-hidden", "true");
    const barraOmplerta = crearElement("span");
    barra.appendChild(barraOmplerta);
    const districtes = crearElement("div", "motor-districtes");

    info.appendChild(nivell);
    info.appendChild(detall);
    info.appendChild(barra);
    info.appendChild(districtes);

    hud.appendChild(anell);
    hud.appendChild(info);

    const capcalera = document.querySelector(".capcalera");
    const cos = document.body;
    if (capcalera && capcalera.parentNode === cos) {
      cos.insertBefore(hud, capcalera.nextSibling);
    } else {
      cos.insertBefore(hud, cos.firstChild);
    }

    motor.hud = hud;
    motor.percent = percent;
    motor.nivell = nivell;
    motor.detall = detall;
    motor.barra = barraOmplerta;
    motor.districtes = districtes;
  }

  function crearNeu() {
    const capa = crearElement("div", "motor-neu");
    capa.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 18; i++) {
      const floc = document.createElement("span");
      floc.style.setProperty("--x", String((i * 37) % 100));
      floc.style.setProperty("--duracio", String(11 + (i % 7) * 1.6) + "s");
      floc.style.setProperty("--retard", String(-(i % 9) * 1.3) + "s");
      floc.style.setProperty("--deriva", String((i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 12)) + "px");
      capa.appendChild(floc);
    }
    document.body.insertBefore(capa, document.body.firstChild);
  }

  function crearToast() {
    const toast = crearElement("div", "motor-toast");
    toast.id = "motorToast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
    motor.toast = toast;
  }

  function mostrarToast(text, tipus) {
    if (!motor.toast || !text) {
      return;
    }
    motor.toast.textContent = text;
    motor.toast.className = "motor-toast motor-toast--visible";
    if (tipus === "error") {
      motor.toast.classList.add("motor-toast--error");
    }
    if (motor.temporitzadorToast !== null) {
      window.clearTimeout(motor.temporitzadorToast);
    }
    motor.temporitzadorToast = window.setTimeout(function () {
      motor.toast.className = "motor-toast";
    }, 3200);
  }

  function textNivell(enllestides) {
    if (enllestides <= 0) {
      return "Guàrdia iniciada";
    }
    if (enllestides <= 3) {
      return "Patrulla de la nit";
    }
    if (enllestides <= 6) {
      return "Cap de torn";
    }
    if (enllestides <= 9) {
      return "Mestre del Solstici";
    }
    return "Llegenda de la Vila d'Hivern";
  }

  function pintarDistrictes() {
    if (!motor.districtes) {
      return;
    }
    motor.districtes.textContent = "";
    const items = document.querySelectorAll("#progresDistrictes .progres__item");
    for (const item of items) {
      const nomEl = item.querySelector(".progres__nom");
      const detallEl = item.querySelector(".progres__detall");
      if (!nomEl || !detallEl) {
        continue;
      }
      const parts = detallEl.textContent.trim().split(" ");
      const fets = Number(parts[0]);
      const total = Number(parts[2]);
      const percentatge = total > 0 ? Math.round((fets / total) * 100) : 0;

      const bloc = crearElement("div", "motor-districte");
      const cap = crearElement("div", "motor-districte__cap");
      cap.appendChild(crearElement("span", "motor-districte__nom", nomEl.textContent));
      cap.appendChild(crearElement("span", "", String(fets) + "/" + String(total)));
      const pista = crearElement("span", "motor-districte__pista");
      const omplerta = crearElement("span");
      omplerta.style.width = String(percentatge) + "%";
      pista.appendChild(omplerta);
      bloc.appendChild(cap);
      bloc.appendChild(pista);
      motor.districtes.appendChild(bloc);
    }
  }

  function marcarTargetes() {
    const targetes = document.querySelectorAll("#llistaCartes .carta");
    let index = 0;
    for (const targeta of targetes) {
      targeta.style.setProperty("--motor-index", String(index));
      if (!targeta.classList.contains("motor-carta")) {
        targeta.classList.add("motor-carta");
      }
      index++;
    }
  }

  function actualitzarHud() {
    if (!motor.hud) {
      return;
    }
    const total = llegirNombre("#totalCartes");
    const enllestides = llegirNombre("#totalEnllestides");
    const pendents = llegirNombre("#totalPendents");
    const pes = llegirText("#pesPendent");
    const carrega = llegirText("#carregaTorn");
    const percentatge = total > 0 ? Math.round((enllestides / total) * 100) : 0;

    motor.percent.textContent = String(percentatge) + "%";
    motor.hud.querySelector(".motor-hud__anell").style.setProperty("--progres", String(percentatge) + "%");
    motor.nivell.textContent = textNivell(enllestides);
    motor.detall.textContent =
      String(enllestides) + " de " + String(total) + " cartes enllestides · " +
      String(pendents) + " pendents · " + pes + " kg pendents · Torn " + carrega + " kg";
    motor.barra.style.width = String(percentatge) + "%";

    pintarDistrictes();
    marcarTargetes();
  }

  function afegirOnada(event) {
    if (!event.target || !event.target.closest) {
      return;
    }
    const boto = event.target.closest(".boto--carta");
    if (!boto) {
      return;
    }
    const rectangle = boto.getBoundingClientRect();
    const onada = crearElement("span", "motor-onada");
    onada.setAttribute("aria-hidden", "true");
    onada.style.left = String(event.clientX - rectangle.left) + "px";
    onada.style.top = String(event.clientY - rectangle.top) + "px";
    boto.appendChild(onada);
    window.setTimeout(function () {
      if (onada.parentNode) {
        onada.parentNode.removeChild(onada);
      }
    }, 600);

    window.setTimeout(function () {
      const missatge = llegirText("#missatgeEstat");
      if (missatge !== "") {
        mostrarToast(missatge, "error");
        return;
      }
      const accions = document.querySelectorAll("#llistaHistorial li");
      if (accions.length > 0) {
        const ultima = accions[accions.length - 1].textContent.trim();
        if (ultima !== "") {
          mostrarToast(ultima, "ok");
        }
      }
    }, 0);
  }

  function iniciarObservadors() {
    const principal = document.querySelector("main");
    if (principal && window.MutationObserver) {
      const observador = new MutationObserver(function () {
        actualitzarHud();
      });
      observador.observe(principal, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    if (window.MutationObserver) {
      const observadorTema = new MutationObserver(function () {
        actualitzarHud();
      });
      observadorTema.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-tema"]
      });
    }

    document.addEventListener("click", afegirOnada);
  }

  function iniciarMotor() {
    crearHud();
    crearNeu();
    crearToast();
    iniciarObservadors();
    actualitzarHud();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarMotor);
  } else {
    iniciarMotor();
  }
})();
