import NavHeader from "./components/NavHeader";
import ScrollHero from "./components/ScrollHero";
import Manifesto from "./components/Manifesto";
import Stages from "./components/Stages";
import Marbling from "./components/Marbling";
import Doneness from "./components/Doneness";
import CallToAction from "./components/CallToAction";
import SiteFooter from "./components/SiteFooter";

export default function App() {
  return (
    <div id="top" className="bg-ink text-bone">
      <NavHeader />
      <main>
        <ScrollHero />
        <Manifesto />
        <Stages />
        <Marbling />
        <Doneness />
        <CallToAction />
      </main>
      <SiteFooter />
    </div>
  );
}
