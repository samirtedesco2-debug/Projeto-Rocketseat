function toggleMode() {
  const body = document.body;
  body.classList.toggle("light");
  const isLight = body.classList.contains("light");

  const profileImage = document.querySelector("#profile img");
  if (profileImage) {
    profileImage.setAttribute(
      "src",
      isLight ? "assets/assets/avatar-light.png" : "assets/assets/avatar.png",
    );
  }

  const iconMap = [
    {
      selector: "#social-links .img-1",
      light: "assets/assets/icons8-github-black.svg",
      dark: "assets/assets/icons8-github white.svg",
    },
    {
      selector: "#social-links .img-2",
      light: "assets/assets/icons8-instagram.svg",
      dark: "assets/assets/icons8-instagram branco.svg",
    },
    {
      selector: "#social-links .img-3",
      light: "assets/assets/icons8-youtube-black.svg",
      dark: "assets/assets/icons8-youtube white.svg",
    },
    {
      selector: "#social-links .img-4",
      light: "assets/assets/icons8-linkedin-black.svg",
      dark: "assets/assets/icons8-linkedin white.svg",
    },
  ];

  iconMap.forEach(({ selector, light, dark }) => {
    const icon = document.querySelector(selector);
    if (icon) {
      icon.setAttribute("src", isLight ? light : dark);
    }
  });
}
