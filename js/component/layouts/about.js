// Page About us
import { Header } from "../pages/header.js";
import { About } from "../pages/about.js";
import { Bottom } from "../pages/bottom.js";
import { Footer } from "../pages/footer.js";



// Page About us
document.querySelector("#header").innerHTML = Header();
document.querySelector("#about").innerHTML = About();
document.querySelector("#bottom").innerHTML = Bottom();
document.querySelector("#footer").innerHTML = Footer();