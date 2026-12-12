import { load_css_from_string as e } from "@vp/common/load_css.js";
// src/index.ts
var t = [{
	name: "Accordion",
	package: "@vp/components/accordion/",
	element: "",
	load: () => import("./accordion/accordion.js"),
	loadCSS: async () => {
		let { default: t } = await import("./accordion-DLcedvHk.js");
		return e(t);
	}
}];
export { t as components };
