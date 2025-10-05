import Link from "next/link";

const ButtonHeaderContact = ({ type }) => {
	return (
		<Link
			className={`header_contact d-none  d-xl-inline-flex`}
			href="tel:18884521505"
		>
			{type === 2 ? (
				<i className="tji-phone"></i>
			) : (
				<span className="icon">
					<i className="tji-phone"></i>
				</span>
			)}

			{type === 2 ? (
				"+91 - 9920205555"
			) : (
					<span className="text">+91 - 99202 05555</span>
			)}
		</Link>
	);
};

export default ButtonHeaderContact;
