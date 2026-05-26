document.querySelectorAll('.tarjeta1, .tarjeta2').forEach(card => {

  card.addEventListener('mousemove', e => {

    const r = card.getBoundingClientRect();

    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const rotY = ((x - r.width / 2) / (r.width / 2)) * 10;
    const rotX = -((y - r.height / 2) / (r.height / 2)) * 8;

    card.style.transform =
      `rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(8px)`;

    card.style.setProperty('--mx', `${(x / r.width) * 100}%`);
    card.style.setProperty('--my', `${(y / r.height) * 100}%`);

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform =
      'rotateY(0deg) rotateX(0deg) translateZ(0px)';

  });

});





/* IMAGEN TUMOR */

const imgTumor = document.querySelector('.imgcerebroTumor');

if (imgTumor) {

  imgTumor.addEventListener('mousemove', e => {

    const r = imgTumor.getBoundingClientRect();

    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const rotY = ((x - r.width / 2) / (r.width / 2)) * 18;
    const rotX = -((y - r.height / 2) / (r.height / 2)) * 14;

    imgTumor.style.transform =
      `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.06)`;

  });

  imgTumor.addEventListener('mouseleave', () => {

    imgTumor.style.transform =
      'rotateY(0deg) rotateX(0deg) scale(1)';

  });

}





/* TEXTO ANIMADO */

const frases = [

  "Mucho más que un simple dolor de cabeza.",

  "Tu cerebro también necesita atención y cuidado.",

  "Reconocer las señales puede salvar vidas."

];

let indiceFrase = 0;
let indiceLetra = 0;
let borrando = false;

const el = document.getElementById('texto-animado');

function escribir() {

  const frase = frases[indiceFrase];

  if (!borrando) {

    el.textContent = frase.substring(0, indiceLetra + 1);

    indiceLetra++;

    if (indiceLetra === frase.length) {

      borrando = true;

      setTimeout(escribir, 2000);

      return;
    }

    setTimeout(escribir, 55);

  } else {

    el.textContent = frase.substring(0, indiceLetra - 1);

    indiceLetra--;

    if (indiceLetra === 0) {

      borrando = false;

      indiceFrase = (indiceFrase + 1) % frases.length;

      setTimeout(escribir, 400);

      return;
    }

    setTimeout(escribir, 30);

  }

}

escribir();





/* IMAGEN MIGRAÑA */

const imgMigra = document.querySelector('.imgCEREBRO');

if (imgMigra) {

  imgMigra.addEventListener('mousemove', e => {

    const r = imgMigra.getBoundingClientRect();

    const x = e.clientX - r.left;
    const y = e.clientY - r.top;

    const rotY = ((x - r.width / 2) / (r.width / 2)) * 16;
    const rotX = -((y - r.height / 2) / (r.height / 2)) * 12;

    imgMigra.style.transform =
      `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.04)`;

  });

  imgMigra.addEventListener('mouseleave', () => {

    imgMigra.style.transform =
      'rotateY(0deg) rotateX(0deg) scale(1)';

  });

}



document.querySelectorAll('.alerta').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rY = ((x - r.width/2) / (r.width/2)) * 12;
    const rX = -((y - r.height/2) / (r.height/2)) * 10;
    card.style.transform = `rotateY(${rY}deg) rotateX(${rX}deg) translateZ(12px)`;
    card.style.setProperty('--mx', `${(x / r.width) * 100}%`);
    card.style.setProperty('--my', `${(y / r.height) * 100}%`);
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
  });
});





// PANTALLA DE CARGA
window.addEventListener('load', () => {
  const loaderScreen = document.querySelector('.loader-screen');
  loaderScreen.classList.add('oculto');

  // La eliminamos del DOM después de que termine la transición
  loaderScreen.addEventListener('transitionend', () => {
    loaderScreen.remove();
  });
});