function toggleMode() {
  let body = document.body;
  body.classList.toggle("light");
  //   if (body.classList.contains("light")) {
  //     body.classList.remove("light");
  //   } else {
  //     body.classList.add("light");
  //   }

  // busca a imagem e armazena na img
  let img = document.querySelector("#profile img");

  if (body.classList.contains("light")) {
    //se estiver com o light coloca a img light
    img.setAttribute("src", "assets/assets/avatar-light.png");
  } else {
    // se não estiver com o light coloca a outra imegem
    img.setAttribute("src", "assets/assets/avatar.png");
  }

  let img1 = document.querySelector("#social-links .img-1");
  if (body.classList.contains("light")) {
    img1.setAttribute("src", "assets/assets/icons8-github-black.svg");
  } else {
    img1.setAttribute("src", "assets/assets/icons8-github white.svg");
  }

  let img2 = document.querySelector("#social-links .img-2");
  if (body.classList.contains("light")) {
    img2.setAttribute("src", "assets/assets/icons8-instagram.svg");
  } else {
    img2.setAttribute("src", "assets/assets/icons8-instagram branco.svg");
  }

  let img3 = document.querySelector("#social-links .img-3");
  if (body.classList.contains("light")) {
    img3.setAttribute("src", "assets/assets/icons8-youtube-black.svg");
  } else {
    img3.setAttribute("src", "assets/assets/icons8-youtube white.svg");
  }

  let img4 = document.querySelector("#social-links .img-4");
  if (body.classList.contains("light")) {
    img4.setAttribute("src", "assets/assets/icons8-linkedin-black.svg");
  } else {
    img4.setAttribute("src", "assets/assets/icons8-linkedin white.svg");
  }
}
