import Hero from "./components/Hero";
import CircleMatch from "./sections/CircleMatch";
import PartnerBrief from "./sections/PartnerBrief";
import Founders from "./sections/Founders";

export default function App() {
  return (
    <main>
      <Hero />
      <CircleMatch />
      <PartnerBrief type="College" id="colleges" title="Bring InteractUp to your campus" />
      <PartnerBrief type="Company" id="companies" title="Put young talent on your project" />
      <Founders />
    </main>
  );
}