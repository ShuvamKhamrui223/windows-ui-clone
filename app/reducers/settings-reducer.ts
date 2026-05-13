import type { ActionDispatch, Dispatch, ReducerState, SetStateAction } from "react";
import { settingsReducerActions } from "~/constants/reducer-action-names";

interface ISettingContextValues {
    backgroundType: "solid color" | "picture";
    setBackgroundType: (
        type: "solid color" | "picture",
    ) => Dispatch<SetStateAction<"solid color" | "picture">>;

    accentColor: string;
    setAccentColor: Dispatch<SetStateAction<string>>
}
export const settingsReducer = ({ state, action }: { state: ReducerState<any>, action: { type: string } }) => {
    switch (action.type) {
        case settingsReducerActions.GET_BACKGROUND_TYPE:
            return {
                state?.backgroundType
            }

        default:
            break;
    }
}