import { Page } from "@valenced/components";
import { Design } from "@valenced/discord/design";
import { DefaultStorage } from "../storage";
import type { PluginSettingsComponent } from "@valenced/plugins/types";
import type { SearchUtilsStorage } from "../storage";

type Props = React.ComponentProps<
	PluginSettingsComponent<{ jsonStorage: SearchUtilsStorage }>
>;

export function SettingsComponent({ api }: Props) {
	const jumpToMessage =
		api.jsonStorage.use(s => "jumpToMessage" in s)?.jumpToMessage ??
		DefaultStorage.jumpToMessage;

	return (
        <Page>
            <Design.TableRowGroup title="Settings">
                <Design.TableSwitchRow
                    label="Jump to message on press"
                    subLabel="Jump to the message on press rather than preview it"
                    value={jumpToMessage}
                    onValueChange={(jumpToMessage) =>
                        api.jsonStorage.set({ jumpToMessage })
                    }
                />
            </Design.TableRowGroup>
        </Page>
    );
}
