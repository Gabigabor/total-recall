// Generated from ToggleButtonGroup.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "ToggleButtonGroup";
  readonly "status": "beta";
  readonly "description": "A set of Toggle Buttons for one choice (single, like a segmented control) or several (multiple, like text formats). Attached by default.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "item"];
  readonly "components": {
    readonly "item": {
      readonly "component": "ToggleButton";
      readonly "props": {
        readonly "size": "{size}";
      };
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Size of every button in the group.";
    };
    readonly "attached": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "true";
      readonly "figma": "Attached";
      readonly "description": "Attached: the buttons touch and share their borders, with rounded corners only at the ends. Spaced: the group gap between them.";
      readonly "args": {
        readonly "false": {
          readonly "isAttached": false;
        };
        readonly "true": {
          readonly "isAttached": true;
        };
      };
    };
    readonly "orientation": {
      readonly "values": readonly ["horizontal", "vertical"];
      readonly "default": "horizontal";
      readonly "figma": "Orientation";
      readonly "description": "A row (the default) or a column.";
      readonly "args": {
        readonly "horizontal": {
          readonly "orientation": "horizontal";
        };
        readonly "vertical": {
          readonly "orientation": "vertical";
        };
      };
    };
    readonly "selection": {
      readonly "values": readonly ["single", "multiple"];
      readonly "default": "single";
      readonly "figma": "Selection";
      readonly "description": "Single: one button is on at a time (a segmented choice). Multiple: any combination.";
      readonly "args": {
        readonly "single": {
          readonly "selectionMode": "single";
        };
        readonly "multiple": {
          readonly "selectionMode": "multiple";
        };
      };
    };
  };
  readonly "states": readonly ["default", "disabled"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/group-gap";
    readonly "when": {
      readonly "attached": readonly ["false"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "overlap";
    readonly "token": "size/border-width";
    readonly "when": {
      readonly "attached": readonly ["true"];
    };
  }];
  readonly "a11y": {
    readonly "role": "radiogroup (single) or toolbar-like group (multiple)";
    readonly "requires": readonly ["aria-label on the group when its purpose isn’t clear from the buttons"];
    readonly "keyboard": readonly ["Arrow keys move between the buttons", "Space / Enter"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a single-selection group for two to five mutually exclusive views, like List / Grid.";
      readonly "example": readonly [{
        readonly "selection": "single";
        readonly "attached": "true";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t mix toggle buttons and ordinary buttons in one group.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Toggle Button Group";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Buttons/Toggle Button Group";
  };
};
export default contract;
