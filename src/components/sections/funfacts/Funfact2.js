import FunfactSingle from "@/components/shared/funfact/FunfactSingle";

const Funfact2 = () => {
	return (
		<section className="h10-counter-section">
			<div className="counter-wrapper">
				<div className="counter-item style-2">
					<div className="bottom-line d-md-none"></div>
					<div className="counter-item-inner">
						<FunfactSingle currentValue={5} symbol={"K+"} />
						<span className="sub-title">Professionals Deployed</span>
					</div>
				</div>

				<div className="counter-item style-2">
					<div className="bottom-line d-md-none"></div>
					<div className="counter-item-inner">
						<FunfactSingle currentValue={10} symbol={"+"} />
						<span className="sub-title">Gulf Countries Served</span>
					</div>
				</div>

				<div className="counter-item style-2">
					<div className="bottom-line d-md-none"></div>
					<div className="counter-item-inner">
						<FunfactSingle currentValue={99} symbol={"%"} />
						<span className="sub-title">Client Satisfaction Rate</span>
					</div>
				</div>

				<div className="counter-item style-2">
					<div className="bottom-line d-md-none"></div>
					<div className="counter-item-inner">
						<FunfactSingle currentValue={500} isSup={"+"} />
						<span className="sub-title">Companies Partnered With</span>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Funfact2;
