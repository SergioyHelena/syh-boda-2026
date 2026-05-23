function openInvitation(){

  document.getElementById('intro').style.display='none';

  document.getElementById('invitation').style.display='block';

  document.getElementById('music').play();
}

const weddingDate = new Date("December 19, 2026 12:00:00").getTime();

const countdown = setInterval(function(){

  const now = new Date().getTime();

  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
  );

  document.getElementById("countdown").innerHTML =
    `${days} días · ${hours} horas · ${minutes} minutos`;

},1000);