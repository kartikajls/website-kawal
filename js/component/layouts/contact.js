import { Header } from "../pages/header.js";
import { Contact } from "../pages/contact.js"
import { Bottom } from "../pages/bottom.js";
import { Footer } from "../pages/footer.js";




document.querySelector("#header").innerHTML = Header();
document.querySelector("#contact").innerHTML = Contact();
document.querySelector("#bottom").innerHTML = Bottom();
document.querySelector("#footer").innerHTML = Footer();