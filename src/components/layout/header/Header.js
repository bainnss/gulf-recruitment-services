"use client";
import ButtonHeaderContact from "@/components/shared/buttons/ButtonHeaderContact";
import ButtonMenuToggler from "@/components/shared/buttons/ButtonMenuToggler";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import ButtonSearch from "@/components/shared/buttons/ButtonSearch";
import useHeaderFunction from "@/hooks/useHeaderFunction";
import HeaderTop from "./HeaderTop";
import Logo from "./Logo";
import Navbar from "./Navbar";

// Removed headerType from props
const Header = ({ isHeaderTop, topbarType, isStickyHeader }) => {
	const isSticky = useHeaderFunction(isStickyHeader);

	// Default classes are: "tj-header-area header-1"
	// Sticky logic is simplified to "header-duplicate header-sticky sticky"
	// Default absolute position is "header-absolute" unless sticky header is active
	const headerClasses = `tj-header-area header-1 ${isStickyHeader
			? "header-duplicate header-sticky"
			: "header-absolute"
		} ${isStickyHeader && isSticky ? "sticky" : ""}`;

	return (
		<header className={headerClasses}>
			{/* HeaderTop only shows if isHeaderTop is true and not a sticky duplicate header */}
			{isHeaderTop && !isStickyHeader && <HeaderTop type={topbarType} />}
			<div className="header-bottom">
				<div className="container-fluid">
					<div className="row">
						<div className="col-12">
							<div className="header-wrapper">
								{/* */}
								{/* Removed headerType prop */}
								<Logo isStickyHeader={isStickyHeader} />

								{/* */}
								{/* Removed headerType prop */}
								<Navbar isStickyHeader={isStickyHeader} />

								{/* Simplified header right info classes to show on large screens */}
								<div className="header_right_info d-none d-lg-inline-flex">
									{/* */}
									<ButtonHeaderContact type={0} />

									{/* */}
									{/* <ButtonSearch /> */}

									{/* */}
									<ButtonPrimary
										text={"Get a quote"}
										url={"/contact"}
										// Simplified className
										className={!isStickyHeader ? "header_btn" : ""}
									/>
								</div>

								{/* */}
								{/* Removed headerType prop and simplified type prop to default 0 */}
								<ButtonMenuToggler isMobile={true} type={0} />
							</div>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;