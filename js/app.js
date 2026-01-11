function init() {
  const hamburger = document.querySelector(".hamburger");
  const sidebarContainer = document.querySelector(".sidebar-container");
  const sidebarCloseButton = document.querySelector(".close-button");
  const openSidebar = () => {
    sidebarContainer.classList.add("show-sidebar");
    console.log(sidebarContainer.classList);
  };
  const closeSidebar = () => {
    sidebarContainer.classList.remove("show-sidebar");
  };
  hamburger.addEventListener("click", openSidebar);
  sidebarCloseButton.addEventListener("click", closeSidebar);
}
init();

function navSticky() {
  const navbarContainer = document.querySelector(".nav-container");
  window.addEventListener("scroll", function () {
    const scrollNumber = window.scrollY;
    const targetNumber = window.innerWidth >= 992 ? 70 : 50;
    if (scrollNumber > targetNumber) {
      navbarContainer.classList.add("sticky-nav");
    } else {
      navbarContainer.classList.remove("sticky-nav");
    }
  });
}
navSticky();
