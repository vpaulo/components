import { load_css_from_string as e } from "@vp/common/load_css";
// src/components.ts
var t = [{
	name: "Accordion",
	package: "@vp/components/accordion/",
	element: "",
	load: () => import("@vp/components/accordion/accordion.js"),
	loadCSS: async () => {
		let { default: t } = await import("@vp/components/accordion/accordion.css?inline");
		return e(t);
	}
}];
export { t as components };
