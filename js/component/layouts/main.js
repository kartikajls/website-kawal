import { Header } from "../pages/header.js";
import { Package } from "../pages/wedding_package.js";
import { Content } from "../pages/content.js";
import { Story } from "../pages/story.js";
import { Gallery } from "../pages/gallery.js";
import { Faq } from "../pages/faq.js";
import { Bottom } from "../pages/bottom.js";
import { Footer } from "../pages/footer.js";




document.querySelector("#header").innerHTML = Header();
document.querySelector("#package").innerHTML = Package();
document.querySelector("#content").innerHTML = Content();
document.querySelector("#story").innerHTML = Story();
document.querySelector("#gallery").innerHTML = Gallery();
document.querySelector("#faq").innerHTML = Faq();
document.querySelector("#bottom").innerHTML = Bottom();
document.querySelector("#footer").innerHTML = Footer();





