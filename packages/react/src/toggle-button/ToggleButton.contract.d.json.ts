// Generated from ToggleButton.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "ToggleButton";
  readonly "status": "beta";
  readonly "description": "A button that stays on or off, e.g. Bold, or a view in a Toggle Button Group. Off it looks like an outlined neutral button; on it looks like a filled primary button. Hovered, Pressed and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "state-overlay", "icon", "label", "focus-ring"];
  readonly "iconSlots": {
    readonly "icon": {
      readonly "prop": "icon";
      readonly "toggle": "showIcon";
      readonly "default": "edit";
      readonly "description": "Icon before the label, by name from the Icons page. Without a label the button shows only the icon and needs an aria-label.";
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Height: small 1.5rem (24px), medium 2rem (32px), large 2.75rem (44px). In a Toggle Button Group it follows the group.";
    };
    readonly "isSelected": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "description": "On: filled primary, like a filled primary button.";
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
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/primary/filled/background";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/neutral/outlined/border";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/primary/filled/background";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "colors/border/disabled";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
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
    readonly "token": "color/neutral/outlined/label";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/primary/filled/label";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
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
    readonly "token": "color/neutral/outlined/label";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/primary/filled/label";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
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
    readonly "role": "button with aria-pressed (or radio / checkbox inside a Toggle Button Group)";
    readonly "requires": readonly ["A label, or aria-label when it shows only an icon"];
    readonly "keyboard": readonly ["Space / Enter"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a toggle button for a state that stays on, like a text format or a view mode.";
      readonly "example": readonly [{
        readonly "isSelected": true;
        readonly "children": "Bold";
        readonly "showIcon": false;
      }];
    }, {
      readonly "text": "Give an icon-only toggle an aria-label that names the state it turns on.";
      readonly "example": readonly [{
        readonly "isSelected": false;
        readonly "children": "";
        readonly "showIcon": true;
        readonly "icon": "filter";
        readonly "aria-label": "Show filters";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a toggle button to run an action once (Save, Delete); use a button.";
      readonly "example": readonly [{
        readonly "isSelected": true;
        readonly "children": "Save";
      }];
    }, {
      readonly "text": "Don’t change the label when it is toggled; the selected look already shows the state.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Toggle Button";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Buttons/Toggle Button";
  };
};
export default contract;
