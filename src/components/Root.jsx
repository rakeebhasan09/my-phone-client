import { Outlet } from "react-router";
import Header from "./Header";

const Root = () => {
	return (
		<div className="container">
			<Header />
			<Outlet />
		</div>
	);
};

export default Root;
