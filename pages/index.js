import PageHead from "../components/pageHead";
import Navbar from "../components/navbar";
import MainLogo from "../components/mainLogo";
import Footer from "../components/footer";
import { ScrollingContent } from "../components/scrollingContent";

export default function Index() {
  return (
    <>
      <PageHead
        title="Jonathan Bezeau | Software Engineer"
        description="The personal website of Jonathan Bezeau, a software engineer with a passion for web development, Dungeons & Dragons, and cosplay."
      />
      <Navbar />
      <ScrollingContent>
        <MainLogo />
      </ScrollingContent>
      <Footer />
    </>
  );
}
