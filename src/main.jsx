import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./components/Root";
import Phones from "./components/Phones";
import Phone from "./components/Phone";

const router = createBrowserRouter([
	{
		path: "/",
		Component: Root,
		children: [
			{
				path: "/phones",
				Component: Phones,
				loader: () => fetch("http://localhost:3173/phones"),
			},
			{
				path: "/phone/:id",
				Component: Phone,
				loader: ({ params }) =>
					fetch(`http://localhost:3173/phones/${params.id}`),
			},
		],
	},
]);

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>
);
