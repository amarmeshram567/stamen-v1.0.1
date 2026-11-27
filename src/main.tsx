import ReactDOM from "react-dom/client";
import Stamen from "@/pages/Stamen";
import "@/index.css";

// One page, no router. (No StrictMode: in development it would mount the page
// twice, and the 3D scene would build twice.)
ReactDOM.createRoot(document.getElementById("root")!).render(<Stamen />);
