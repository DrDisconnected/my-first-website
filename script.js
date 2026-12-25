const surpriseButton = document.querySelector("#surprise-button");
const welcomescreen = document.querySelector(".welcome-screen");
const surprisesection = document.querySelector("#surprise-section");
const butterfly = document.querySelector(".butterfly");
const no = document.querySelector("#no");
const yes = document.querySelector("#yes");
const answer = document.querySelector("#answer");
const questionbox = document.querySelector(".question-box");
const finalbutton = document.querySelector("#final-button");
const pollen = document.querySelector("#pollen");
const plant = document.querySelector("#plant");
const wish = document.querySelector("#wish");
const spots = document.querySelector("#spots");
const memory = document.querySelector("#memory");
const music = new Audio("song.mp3");
const replay = document.querySelector("#replay");
const dialog = document.querySelector("#dialog");
const dialogText = document.querySelector("#dialog-text");
const drank = document.querySelector("#drank");
const notyet = document.querySelector("#notyet");
const closeDialog = document.querySelector("#close-dialog");

music.loop = true;
music.volume = 0.3;

const bling = new Audio("bling.mp3");
bling.volume = 0.5;

function playBling() {}

surpriseButton.addEventListener("click", function () {
  music.play();
  welcomescreen.classList.add("FadeOut");
  surpriseButton.classList.add("FadeOut");

  setTimeout(function () {
    welcomescreen.classList.add("hidden");
    surpriseButton.classList.add("hidden");
    surprisesection.classList.remove("hidden");
    surprisesection.classList.add("FadeIn");
  }, 1000);
});

no.addEventListener("click", function () {
  const maxX = window.innerWidth - no.offsetWidth;
  const maxY = window.innerHeight - no.offsetHeight;

  no.style.position = "fixed";
  no.style.left = Math.random() * maxX + "px";
  no.style.top = Math.random() * maxY + "px";
});

function turnIntoButterfly(btn) {
  const spot = btn.getBoundingClientRect();
  const x = spot.left + spot.width / 2 - 36;
  const y = spot.top + spot.height / 2 - 27;
  const endX = window.innerWidth - 92;
  const endY = window.innerHeight - 74;
  const side = btn === yes ? -1 : 1; // one goes left, one right

  btn.animate([{ transform: "scale(1)" }, { transform: "scale(0)" }], {
    duration: 400,
    fill: "forwards",
  });

  const copy = document.createElement("div");
  copy.classList.add("morph");
  copy.appendChild(butterfly.querySelector("svg").cloneNode(true));
  document.body.appendChild(copy);

  const frames = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const e = t * t * (3 - 2 * t); // gentle start and finish
    const u = 1 - e;

    // a curve shaped by two "pull" points
    let px =
      u * u * u * x +
      3 * u * u * e * (x + side * 130) +
      3 * u * e * e * (endX - 140) +
      e * e * e * endX;
    let py =
      u * u * u * y +
      3 * u * u * e * (y - 170) +
      3 * u * e * e * (y + side * 60) +
      e * e * e * endY;

    // flutter that calms down as it arrives
    py += Math.sin(t * Math.PI * 8) * 12 * (1 - t);
    px = Math.max(0, Math.min(px, window.innerWidth - 72));

    const tilt = Math.sin(t * Math.PI * 4 + side) * 15 * (1 - t);
    const size = Math.min(1, t * 6); // grows out of the button

    frames.push({
      transform: `translate(${px}px, ${py}px) rotate(${tilt}deg) scale(${size})`,
      opacity: t < 0.9 ? 1 : (1 - t) * 10,
    });
  }

  const flight = copy.animate(frames, {
    duration: 3500,
    easing: "linear",
    fill: "forwards",
  });

  flight.onfinish = function () {
    copy.remove();
  };
}

yes.addEventListener("click", function () {
  turnIntoButterfly(yes);
  turnIntoButterfly(no);
  playBling();

  setTimeout(function () {
    surprisesection.classList.remove("FadeIn");
    surprisesection.classList.add("FadeOut");

    setTimeout(function () {
      questionbox.classList.add("hidden");
      answer.classList.remove("hidden");
      surprisesection.classList.remove("FadeOut");
      surprisesection.classList.add("FadeIn");
    }, 700);
  }, 600);
});

document.querySelectorAll(".spot").forEach(function (spot) {
  spot.addEventListener("click", function () {
    playBling();
    memory.textContent = spot.dataset.memory; // put in this flower's text
    memory.classList.remove("hidden");

    memory.classList.remove("FadeIn");
    void memory.offsetWidth; // lets the fade replay
    memory.classList.add("FadeIn");
  });
});

replay.addEventListener("click", function () {
  location.reload();
});

notyet.addEventListener("click", function () {
  dialogText.textContent = "Jao, pehle pani piyo! 😤";
});

drank.addEventListener("click", function () {
  dialogText.textContent = "Good girl! Stay hydrated in 2027 too 💗";
  drank.classList.add("hidden");
  notyet.classList.add("hidden");
  closeDialog.classList.remove("hidden");
});

closeDialog.addEventListener("click", function () {
  dialog.classList.add("hidden");
});

finalbutton.addEventListener("click", function () {
  surprisesection.classList.remove("FadeIn");
  surprisesection.classList.add("FadeOut");
  playBling();

  setTimeout(function () {
    surprisesection.classList.add("hidden");
    butterfly.classList.remove("hidden");
    butterfly.classList.add("FadeIn");

    setTimeout(function () {
      butterfly.classList.remove("FadeIn");
      butterfly.classList.add("fly-center");

      setTimeout(function () {
        pollen.classList.remove("hidden");

        setTimeout(function () {
          pollen.classList.add("hidden");
          butterfly.classList.add("gone"); // seed has landed
          plant.src = "plant.svg";
          plant.classList.remove("hidden");

          setTimeout(function () {
            wish.classList.remove("hidden");
            wish.classList.add("FadeIn");
            typewish();
            spots.classList.remove("hidden");
            setTimeout(function () {
              memory.classList.add("hidden"); // avoid overlap
              dialog.classList.remove("hidden");
              dialog.classList.add("FadeIn");
              playBling();
            }, 12000);
            setTimeout(function () {
              replay.classList.remove("hidden");
            }, 15000);
            setInterval(makepetal, 300);
          }, 8000);
        }, 2000); // seed falling
      }, 7000); // butterfly flying (same as fly-center)
    }, 1000);
  }, 1000);
});

function typewish() {
  const letters = Array.from(wish.textContent.trim().replace(/\s+/g, " "));
  let i = 0;
  wish.textContent = "";

  const typing = setInterval(function () {
    wish.textContent += letters[i];
    i++;
    if (i == letters.length) {
      clearInterval(typing);
    }
  }, 80);
}

function makepetal() {
  const petal = document.createElement("div"); // a new one each time
  petal.classList.add("petal");
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 4 + Math.random() * 4 + "s";
  document.body.appendChild(petal);

  setTimeout(function () {
    petal.remove(); // clean up
  }, 8000);
}

const musicButton = document.querySelector("#music-button");

musicButton.addEventListener("click", function () {
  if (music.paused) {
    music.play();
    musicButton.textContent = "Pause music";
  } else {
    music.pause();
    musicButton.textContent = "Play music";
  }
});

surpriseButton.addEventListener("click", function () {
  musicButton.textContent = "Pause music";
});
