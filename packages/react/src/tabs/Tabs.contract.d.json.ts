// Generated from Tabs.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Tabs";
  readonly "status": "beta";
  readonly "description": "Switches between views of the same context without leaving the page: a tab list of Tabs, and one panel per tab, of which only the selected tab’s panel shows.";
  readonly "category": "navigation";
  readonly "anatomy": readonly ["container", "list", "item", "panel", "focus-ring"];
  readonly "components": {
    readonly "item": {
      readonly "component": "Tab";
      readonly "props": {
        readonly "size": "{size}";
        readonly "appearance": "{appearance}";
      };
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Size of every tab and the gap between the tab list and the panel.";
    };
    readonly "appearance": {
      readonly "values": readonly ["underline", "contained"];
      readonly "default": "underline";
      readonly "figma": "Appearance";
      readonly "description": "Underline: a divider along the tab list and a primary line on the selected tab. Contained: no divider; the selected tab gets a tinted background.";
    };
    readonly "orientation": {
      readonly "values": readonly ["horizontal", "vertical"];
      readonly "default": "horizontal";
      readonly "figma": "Orientation";
      readonly "description": "Horizontal: the tab list above the panel. Vertical: the tab list beside the panel, at its start.";
    };
  };
  readonly "states": readonly ["default", "focused"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/content-gap";
  }, {
    readonly "part": "list";
    readonly "property": "border";
    readonly "token": "color/border/default";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
    };
  }, {
    readonly "part": "list";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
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
  }, {
    readonly "part": "focus-ring";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }];
  readonly "a11y": {
    readonly "role": "tablist of tabs, each controlling a tabpanel";
    readonly "requires": readonly ["An aria-label on the TabList that names what the tabs switch", "One TabPanel per Tab, with the same id"];
    readonly "keyboard": readonly ["Tab moves to the selected tab, then into its panel", "Arrow keys move between tabs and show their panels", "Home / End: first / last tab"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use tabs to split related content into a few views at the same level, like the sections of a settings page.";
      readonly "example": readonly [{
        readonly "appearance": "underline";
        readonly "orientation": "horizontal";
      }];
    }, {
      readonly "text": "Use the contained appearance where tabs sit inside a card or toolbar and a divider would add clutter.";
      readonly "example": readonly [{
        readonly "appearance": "contained";
        readonly "orientation": "horizontal";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use tabs for steps that must be done in order; use a stepper or separate pages.";
    }, {
      readonly "text": "Don’t nest tabs inside a tab panel.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Tabs";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Navigation/Tabs";
  };
};
export default contract;
