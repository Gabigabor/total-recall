// Generated from ButtonGroup.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "ButtonGroup";
  readonly "status": "beta";
  readonly "description": "Lays out related Buttons and Icon Buttons together and gives them one Size, Appearance and Variant. Spaced by default; Attached joins them into one bar.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "item"];
  readonly "components": {
    readonly "item": {
      readonly "component": "Button";
      readonly "props": {
        readonly "appearance": "{appearance}";
        readonly "variant": "{variant}";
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
      readonly "default": "false";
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
    readonly "appearance": {
      readonly "values": readonly ["filled", "outlined", "text"];
      readonly "default": "outlined";
      readonly "figma": "Appearance";
      readonly "description": "Appearance of every button in the group (a button can still set its own).";
      readonly "args": {
        readonly "filled": {
          readonly "appearance": "filled";
        };
        readonly "outlined": {
          readonly "appearance": "outlined";
        };
        readonly "text": {
          readonly "appearance": "text";
        };
      };
    };
    readonly "variant": {
      readonly "values": readonly ["primary", "neutral"];
      readonly "default": "neutral";
      readonly "figma": "Variant";
      readonly "description": "Variant of every button in the group: Neutral for most groups, Primary for the main actions.";
      readonly "args": {
        readonly "primary": {
          readonly "variant": "primary";
        };
        readonly "neutral": {
          readonly "variant": "neutral";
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
    readonly "role": "group";
    readonly "requires": readonly ["aria-label on the group when its purpose isn’t clear from the buttons"];
    readonly "keyboard": readonly ["Tab moves between the buttons", "Space / Enter"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Group buttons that act on the same thing, like Undo and Redo.";
      readonly "example": readonly [{
        readonly "attached": "true";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t put more than one primary action in a group.";
      readonly "example": readonly [{
        readonly "appearance": "filled";
        readonly "variant": "primary";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Button Group";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Buttons/Button Group";
  };
};
export default contract;
