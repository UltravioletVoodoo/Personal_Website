import PageHead from "../components/pageHead";
import Navbar from "../components/navbar";
import AboutContent from "../components/aboutContent";
import Footer from "../components/footer";
import { ScrollingContent } from "../components/scrollingContent";

export default function About() {
  return (
    <>
      <PageHead
        title="About | Jonathan Bezeau"
        description="Learn more about Jonathan Bezeau, his work as a software engineer, and his hobbies including Dungeons & Dragons and cosplay."
        path="/about"
      />
      <Navbar />
      <ScrollingContent>
        <AboutContent />
      </ScrollingContent>
      <Footer />
    </>
  );
}
