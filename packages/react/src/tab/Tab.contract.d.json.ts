// Generated from Tab.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Tab";
  readonly "status": "beta";
  readonly "description": "One tab in the tab list of Tabs: a label (and an optional icon) that shows its panel. The selected tab is marked by the indicator line (underline) or the selected background (contained). Size, appearance and orientation come from Tabs.";
  readonly "category": "navigation";
  readonly "anatomy": readonly ["container", "state-overlay", "icon", "label", "indicator", "focus-ring"];
  readonly "iconSlots": {
    readonly "icon": {
      readonly "prop": "icon";
      readonly "figma": "Icon";
      readonly "toggle": "Show icon";
      readonly "default": "settings";
      readonly "description": "Icon before the label, by name from the Icons page. Use icons on every tab of a list or on none.";
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Height: Small 2rem (32px), Medium 2.5rem (40px), Large 3rem (48px). Set on Tabs.";
    };
    readonly "appearance": {
      readonly "values": readonly ["underline", "contained"];
      readonly "default": "underline";
      readonly "figma": "Appearance";
      readonly "description": "How the selected tab is marked: Underline, a primary line along the tab; Contained, a tinted background. Set on Tabs.";
    };
    readonly "selected": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Selected";
      readonly "description": "The tab whose panel is shown: default content colour and the indicator or selected background; the others use the subtle content colour.";
      readonly "args": {
        readonly "false": {
          readonly "isSelected": false;
        };
        readonly "true": {
          readonly "isSelected": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "hovered", "pressed", "focused", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "pressed": "pressed";
    readonly "focused": "focus";
  };
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "height";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding-x";
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "container";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/selected/background";
    readonly "when": {
      readonly "appearance": readonly ["contained"];
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "appearance": readonly ["contained"];
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "indicator";
    readonly "property": "fill";
    readonly "token": "color/selected/indicator";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "indicator";
    readonly "property": "fill";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "indicator";
    readonly "property": "thickness";
    readonly "token": "size/indicator-thickness";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
      readonly "selected": readonly ["true"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "stroke";
    readonly "token": "colors/focus-ring";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "stroke-width";
    readonly "token": "sizes/focus-ring/width";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "offset";
    readonly "token": "sizes/focus-ring/offset";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }];
  readonly "a11y": {
    readonly "role": "tab (aria-selected, aria-controls its tabpanel), inside a tablist";
    readonly "requires": readonly ["A short visible label", "A matching TabPanel with the same id"];
    readonly "keyboard": readonly ["Arrow keys move between tabs (Left/Right, or Up/Down when vertical)", "Home / End: first / last tab", "Tab moves into the panel"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Keep tab labels short, one or two words, and in the same form (all nouns).";
      readonly "example": readonly [{
        readonly "selected": "true";
        readonly "children": "Overview";
        readonly "showIcon": false;
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use tabs to run an action or change a value; use a button, or a toggle button group for a setting.";
      readonly "example": readonly [{
        readonly "selected": "false";
        readonly "children": "Save";
      }];
    }, {
      readonly "text": "Don’t mix tabs with and without icons in one list.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Tab";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Navigation/Tab";
  };
};
export default contract;
