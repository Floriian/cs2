import { setupBindGenerator } from "./feat/bind-generator";
import "./style.css";

setupBindGenerator(document.querySelector<HTMLDivElement>("#app")!);
