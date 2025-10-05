import Footer from "@/components/layout/footer/Footer";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import About1 from "@/components/sections/About/About1";
import Blogs1 from "@/components/sections/blogs/Blogs1";
import Features from "@/components/sections/features/Features";
import Funfact1 from "@/components/sections/funfacts/Funfact1";
import Funfact2 from "@/components/sections/funfacts/Funfact2";
import Hero from "@/components/sections/heros/Hero";
import Portfolios1 from "@/components/sections/portfolios/Portfolios1";
import Services1 from "@/components/sections/services/Services1";
import Skills1 from "@/components/sections/Skills/Skills1";
import Testimonials1 from "@/components/sections/testimonials/Testimonials1";
import Testimonials3 from "@/components/sections/testimonials/Testimonials3";
import Testimonials4 from "@/components/sections/testimonials/Testimonials4";
import Testimonials5 from "@/components/sections/testimonials/Testimonials5";
import Testimonials6 from "@/components/sections/testimonials/Testimonials6";
import Testimonials7 from "@/components/sections/testimonials/Testimonials7";
import Testimonials8 from "@/components/sections/testimonials/Testimonials8";
import TjMagicCursor from "@/components/shared/others/TjMagicCursor";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import FooterStack from "@/components/shared/wrappers/FooterStack";

export default function Home() {
	return (
		<div>
			<Header isHeaderTop={true} />
			<Header isStickyHeader={true} isHeaderTop={true} />
			<main>
				<Hero />
				<Features />
				<About1 />
				<Services1 />
				<Funfact2 />
				<Skills1 />
				<Testimonials7 />
			</main>
			<FooterStack>
				<Footer2 />
			</FooterStack>
			<ClientWrapper />
			<TjMagicCursor />
		</div>
	);
}
