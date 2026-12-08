
import { Header } from "../pages/header.js";

import { Bottom } from "../pages/bottom.js";
import { Footer } from "../pages/footer.js";




document.querySelector("#header").innerHTML = Header();

document.querySelector("#bottom").innerHTML = Bottom();
document.querySelector("#footer").innerHTML = Footer();