const images = [
  "https://i.pravatar.cc/150?img=1",
  "https://i.pravatar.cc/150?img=2",
  "https://i.pravatar.cc/150?img=3",
  "https://i.pravatar.cc/150?img=4",
  "https://i.pravatar.cc/150?img=5",
];

const zurag = document.getElementById("gallery");
zurag.style.display = "flex";
zurag.style.gap = "20px";

const avatar = document.getElementById("avatar");

for (let i = 0; i < images.length; i++) {
  const imgTag = document.createElement("img");
  imgTag.src = images[i];
  zurag.appendChild(imgTag);

  imgTag.addEventListener("click", function () {
    imgTag.style.border='solid, 2px, black'
    avatar.style.border='solid, 2px, black'
    avatar.src = images[i]
  });
}
s