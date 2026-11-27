import Stage from "@/components/stamen/Stage";
import Loader from "@/components/stamen/Loader";
import Nav from "@/components/stamen/Nav";
import Hud from "@/components/stamen/Hud";
import Cart from "@/components/stamen/Cart";
import Build from "@/components/stamen/Build";
import { Bloom, Scatter, Closer, Stems } from "@/components/stamen/Chapters";
import { Care, Footer } from "@/components/stamen/Care";

/**
 * STAMEN: a flower studio that sends its flowers in bud, as one live 3D film
 * you scroll through. A bouquet opens over three days of window light, its
 * petals scatter at the lens, the camera goes into an anemone's stamens, then
 * the stems one by one, and a bouquet you build yourself. Every flower, the
 * vase, the wrap and the light are built in code in the browser.
 */
export default function Stamen() {
  return (
    <div className="stamen relative">
      <Stage />
      <Loader />
      <Nav />
      <Hud />
      <main className="relative z-10">
        <Bloom />
        <Scatter />
        <Closer />
        <Stems />
        <Build />
        <Care />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <Cart />
    </div>
  );
}
