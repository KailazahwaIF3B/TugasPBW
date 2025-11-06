// Fungsi scroll halus
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Fungsi tampilkan artikel
function showArticle(text) {
  const content = document.getElementById("articleContent");
  content.innerText = text;
}