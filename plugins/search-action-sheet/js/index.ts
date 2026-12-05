import { patchSearchListRow } from "./patches/searchrowlist";
import { DefaultStorage } from "./storage";
import { SettingsComponent } from "./ui/Settings";
import type { SearchUtilsStorage } from "./storage";

export default plugin<{ jsonStorage: SearchUtilsStorage }>({
	jsonStorage: {
		load: true,
		default: DefaultStorage,
	},

	start(api) {
		patchSearchListRow(api);
	},

    SettingsComponent
});
