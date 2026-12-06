// Generated from SplitButton.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "SplitButton";
  readonly "status": "beta";
  readonly "description": "A main action and a menu of related actions in one control: a Button for the main action, joined to an Icon Button (chevron-down) that opens a Menu.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "action", "trigger", "menu"];
  readonly "components": {
    readonly "action": {
      readonly "component": "Button";
      readonly "props": {
        readonly "appearance": "{appearance}";
        readonly "variant": "{variant}";
        readonly "size": "{size}";
      };
      readonly "corners": "start";
    };
    readonly "trigger": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "{appearance}";
        readonly "variant": "{variant}";
        readonly "size": "{size}";
        readonly "icon": "chevron-down";
      };
      readonly "corners": "end";
    };
    readonly "menu": {
      readonly "component": "Menu";
      readonly "props": {
        readonly "size": "{size}";
      };
      readonly "overlay": true;
    };
  };
  readonly "props": {
    readonly "appearance": {
      readonly "values": readonly ["filled", "outlined"];
      readonly "default": "filled";
      readonly "figma": "Appearance";
      readonly "description": "Filled for the main action of a view (the two halves are divided by a thin gap), Outlined for secondary ones (they share one border).";
      readonly "args": {
        readonly "filled": {
          readonly "appearance": "filled";
        };
        readonly "outlined": {
          readonly "appearance": "outlined";
        };
      };
    };
    readonly "variant": {
      readonly "values": readonly ["primary", "neutral"];
      readonly "default": "primary";
      readonly "figma": "Variant";
      readonly "description": "Primary for the main action, Neutral for secondary ones.";
      readonly "args": {
        readonly "primary": {
          readonly "variant": "primary";
        };
        readonly "neutral": {
          readonly "variant": "neutral";
        };
      };
    };
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Height of both halves: Small 1.5rem (24px), Medium 2rem (32px), Large 2.75rem (44px).";
    };
  };
  readonly "states": readonly ["default", "disabled"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/border-width";
    readonly "when": {
      readonly "appearance": readonly ["filled"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "overlap";
    readonly "token": "size/border-width";
    readonly "when": {
      readonly "appearance": readonly ["outlined"];
    };
  }];
  readonly "a11y": {
    readonly "role": "group: a button, and a menu button (aria-haspopup) that opens a menu";
    readonly "requires": readonly ["A label on the action", "menuLabel on the trigger, e.g. “More save options”"];
    readonly "keyboard": readonly ["Tab moves between the two halves", "Enter / Space / Arrow Down opens the menu"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use it when one action is the most common and a few close variants exist, like Save and Save as.";
      readonly "example": readonly [{
        readonly "appearance": "filled";
        readonly "variant": "primary";
        readonly "children": "Save";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use it when the actions are equally important; use a menu button or separate buttons.";
    }, {
      readonly "text": "Don’t put unrelated actions in its menu.";
      readonly "example": readonly [{
        readonly "appearance": "outlined";
        readonly "variant": "neutral";
        readonly "children": "Export";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Split Button";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Buttons/Split Button";
  };
};
export default contract;
