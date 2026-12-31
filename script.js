// The small hunt at the top. These riddles are only for this page; none of them is in the game.
const riddles = [
  ["I have one eye and only open it at night. Sailors are glad when I look their way.", 3],
  ["Without me you would have to read this by candlelight.", 8],
  ["Thanks to me your shower works, though I have never needed one myself.", 0],
  ["The people who work here hope for a clear sky and an early sunset.", 1],
];
const riddle = document.getElementById("riddle"), answer = document.getElementById("answer"), next = document.getElementById("next");
const squares = [...document.querySelectorAll("#grid button")];
let now = 0, found = false;

squares.forEach((square, i) => square.addEventListener("click", () => {
  if (found) return;
  const place = square.dataset.place;
  if (i !== riddles[now][1]) {
    square.classList.add("wrong");
    answer.textContent = `Not there. That is ${place}.`;
    return;
  }
  found = true;
  square.classList.add("right");
  answer.textContent = `Found: ${place}. In the game, this square now splits into nine smaller ones.`;
  next.hidden = false;
}));

next.addEventListener("click", () => {
  now = (now + 1) % riddles.length;
  found = false;
  squares.forEach(square => square.classList.remove("wrong", "right"));
  riddle.textContent = riddles[now][0];
  answer.textContent = "Which of these nine places is it?";
  next.hidden = true;
  squares[0].focus({ preventScroll: true });
});

// Who visits with Linux gets that button first.
if (/Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent)) {
  const main = document.getElementById("main-download"), other = document.getElementById("other-download");
  [main.href, other.href] = [other.href, main.href];
  [main.textContent, other.textContent] = [other.textContent, main.textContent];
  main.closest("p").nextElementSibling.firstChild.textContent = "Free, 554 MB. ";
}

// The map that becomes nine times smaller: each lit square is the whole next one.
const steps = [[0, 330, "3 km", 5], [360, 150, "1 km", 1], [540, 60, "333 m", 4]];
let drawing = "";
steps.forEach(([x, size, name, lit], step) => {
  const top = 330 - size, cell = size / 3, gap = size * 0.02;
  for (let i = 0; i < 9; i++)
    drawing += `<rect x="${x + (i % 3) * cell + gap}" y="${top + Math.floor(i / 3) * cell + gap}" width="${cell - gap * 2}" height="${cell - gap * 2}" fill="${i === lit ? "#f2b134" : "#4a4076"}"/>`;
  drawing += `<text x="${x + size / 2}" y="362">${name}</text>`;
});
document.getElementById("map").innerHTML = drawing;
