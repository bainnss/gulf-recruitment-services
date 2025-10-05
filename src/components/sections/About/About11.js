import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const About11 = () => {
	return (
		<section className="tj-about-info section-space">
			<div className="container">
				<div className="row rg-30 justify-content-between">
					<div className="col-lg-6 col-md-12">
						<div className="pricing-left-content">
							<div className="sec-heading mb-0">
								<span className="sub-title wow fadeInUp" data-wow-delay="0.1s">
									About our company
								</span>
								<h2 className="sec-title text-anim">
									Crafting success through tailored recruitment solutions for every hiring challenge.
								</h2>
							</div>
						</div>
					</div>
					<div className="col-lg-6 col-md-12">
						<div className="desc mb-30 wow fadeInUp" data-wow-delay="0.3s">
							<p>
								Our mission is to connect skilled professionals with leading Gulf employers, helping businesses of all sizes thrive in an ever-changing marketplace. We are committed to delivering exceptional value through strategic recruitment, innovative hiring solutions, and a deep understanding of industry needs.
							</p>
							<p>
								Committed to delivering exceptional value through strategic insight and innovative recruitment approaches that empower both talent and employers.
							</p>
						</div>
						<div className="about-btn wow fadeInUp" data-wow-delay="0.5s">
							<ButtonPrimary text={"Learn more"} url={"/contact"} />
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About11;
