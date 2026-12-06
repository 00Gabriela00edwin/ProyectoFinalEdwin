import Cover from "./Cover";
import Marquee from "./Marquee";
import ItemListContainer from "./ItemListContainer";
import Craft from "./Craft";
import About from "./About";
import Process from "./Process";
import CtaBand from "./CtaBand";
import usePageMeta from "../hooks/usePageMeta";

const Home = () => {
  usePageMeta();

  return (
    <>
      <Cover />
      <Marquee />
      <ItemListContainer />
      <Craft />
      <About />
      <Process />
      <CtaBand />
    </>
  );
};

export default Home;
