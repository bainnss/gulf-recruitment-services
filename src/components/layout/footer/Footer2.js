import BackToTop from "@/components/shared/others/BackToTop";
import Link from "next/link";

const Footer2 = () => {
	return (
		<footer className="tj-footer-area footer-2 fix">
			<div className="footer-top-area">
				<div className="container">
					<div className="row line rg-50">
						<div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
							<div className="footer-widget footer2-col-1 footer-info">
								<div className="footer-logo">
									<Link href="/">
										<img src="/images/logos/logo.png" alt="solvior" />
									</Link>
								</div>
								<p className="desc">
									Our mission is to empower talented individuals and businesses across the Gulf to grow and thrive in an ever-evolving global job market.
								</p>
								<div className="footer-social">
									<h5 className="title">Follow Us:</h5>
									<ul>
										<li>
											<Link href="https://www.facebook.com/share/1SVuNGUcgS/?mibextid=wwXIfr">
												<i className="fa-brands fa-facebook-f"></i>
											</Link>
										</li>
										<li>
											<Link href="https://www.instagram.com/gulflinkservices_?igsh=ZG11ZjRicWtqNWp6&utm_source=qr">
												<i className="fa-brands fa-instagram"></i>
											</Link>
										</li>
										{/* <li>
											<Link href="https://x.com/">
												<i className="fa-brands fa-twitter"></i>
											</Link>
										</li> */}
										<li>
											<Link href="https://youtube.com/@gulflinkservices?si=mZ6KI8WHZHgJZuR9">
												<i className="fa-brands fa-youtube"></i>
											</Link>
										</li>
									</ul>
								</div>
							</div>
						</div>
						<div className="col-xl-4 col-lg-3 col-md-6 col-sm-6">
							<div className="footer-widget footer2-col-2 footer-contact-infos">
								<div className="footer-title">
									<h4 className="title">Our offices</h4>
								</div>
								<div className="infos-item">
									<span>Headquarters - Mumbai</span>
									<p>11/17 bldg no.3 Navjivan commericial premises, lamington road Mumbai Central - 40008</p>
									<Link href="tel:2240063662">+91 22 - 4006 3662</Link> <br/>
									<Link href="tel:2240063662">+91 9920205555</Link> <br/>
								</div>
								<div className="infos-item">
									<span>Operations - Mira road</span>
									<p>B - 008 presidency classic county, Mira Bhayender - 401107</p>
									<Link href="tel:1009544-7818">+1 (009) 544-7818</Link>
								</div>
							</div>
						</div>
						
						<div className="col-xl-2 col-lg-2 col-md-6 col-sm-6">
							<div className="footer-widget footer2-col-4 widget_nav_menu">
								<div className="footer-title">
									<h4 className="title">Services</h4>
								</div>
								<div className="widget-menu">
									<ul>
										<li>
											<Link href="/services">Oil and Gas Manpower</Link>
										</li>
										<li>
											<Link href="/services">Logistics and Transport</Link>
										</li>
										<li>
											<Link href="/services">Operation & Management</Link>
										</li>
										<li>
											<Link href="/services">Hotel, Restaurant & Cafe</Link>
										</li>
										<li>
											<Link href="/services">Construction Site</Link>
										</li>
										<li>
											<Link href="/services">IT consulting</Link>
										</li>
										<li>
											<Link href="/services">Leadership </Link>
										</li>
									</ul>
								</div>
							</div>
						</div>
						<div className="col-xl-2 col-lg-3 col-md-6 col-sm-6">
							<div className="footer-widget footer2-col-3 widget_nav_menu">
								<div className="footer-title">
									<h4 className="title">Resourses</h4>
								</div>
								<div className="widget-menu">
									<ul>
										<li>
											<Link href="/contact">Contact us</Link>
										</li>
										<li>
											<Link href="/contact">Privacy policy</Link>
										</li>
										{/* <li>
											<Link href="about">Recognitions</Link>
										</li>
										<li>
											<Link href="careers">
												Careers <span>New</span>
											</Link>
										</li>
										<li>
											<Link href="/blog-grid">Blog</Link>
										</li>
										<li>
											<Link href="/team">Feedback</Link>
										</li>
										<li>
											<Link href="/contact">Error 404</Link>
										</li> */}
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="footer-copyright-area-2">
				<div className="container">
					<div className="row line">
						<div className="col-xl-4"></div>
						<div className="col-xl-8">
							<div className="copyright-2">
								<div className="copyright-content-area">
									<div className="copyright-text">
										<p>
											© 2025{" "}
											<Link href="/" target="_blank">
												{" "}
												Gulf Link Services{" "}
											</Link>{" "}
											All right reserved.
										</p>
									</div>
									<div className="copyright-menu">
										<ul>
											<li>
												<Link href="/contact">Policy & privacy</Link>
											</li>
											<li>
												<Link href="/contact">Terms & conditions</Link>
											</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* <!-- start: back to top --> */}
			<BackToTop />
			{/* <!-- end: back to top --> */}
		</footer>
	);
};

export default Footer2;
