import { Link } from "react-router";
import "./Header.css";

const Header = () => {
	return (
		<div className="header">
			<Link to="/">Home</Link>
			<Link to="/phones">Phones</Link>
		</div>
	);
};

export default Header;
