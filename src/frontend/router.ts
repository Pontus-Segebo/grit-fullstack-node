import { routes, type pathName } from "./routes";

// function to render the page content
async function renderContent(pathname: pathName) {
  // target the page-content element inside index.html
  const contentElement = document.getElementById("page-content");
  if (contentElement) {
    // render the page html
    contentElement.innerHTML = routes[pathname].html();
    // render the page logic
    await routes[pathname].logic();
  }
}

// function to navigate to a page
function navigateTo(pathname: string) {
  // check if pathname is part of our routes object
  if (pathname in routes) {
    // render page content
    renderContent(pathname as pathName);
  } else {
    // render 404 page
    renderContent("404");
  }
  // push new state to browser history to enable browser back and forward press
  history.pushState({ pathname: pathname }, "", pathname);
}

// target all the links inside our index.html file
document.querySelectorAll<HTMLAnchorElement>("a[data-link]").forEach((link) => {
  // add event listener for click
  link.addEventListener("click", (e) => {
    // prevent from navigating with full page reload
    e.preventDefault();
    // extract the url from the target href
    const url = new URL(link.href);
    // provide the pathname
    navigateTo(url.pathname);
  });
});

// handle back and forward navigations from the browser
window.addEventListener("popstate", (e) => {
  // check that state is valid
  if (e.state && "pathname" in e.state) {
    if (e.state.pathname in routes) {
      // then render correct page
      renderContent(e.state.pathname);
    } else {
      // or 404
      renderContent("404");
    }
  }
});

// Initial site render when the JavaScript is loaded into the browser
const initialPath = window.location.pathname;
// set the history state to the current path
history.replaceState({ pathname: initialPath }, "", initialPath);
// render first page that user visits
if (initialPath in routes) {
  renderContent(window.location.pathname as pathName);
} else {
  renderContent("404");
}
