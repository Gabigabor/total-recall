// Generated from CheckboxGroup.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "CheckboxGroup";
  readonly "status": "beta";
  readonly "description": "A labelled set of checkboxes: the user picks any number of options. Holds Checkbox items, the Form Label and the Form Helper Text (hint or error message).";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "items", "description", "error-message"];
  readonly "components": {
    readonly "label": "FormLabel";
    readonly "description": "FormHelperText";
    readonly "error-message": "FormHelperText";
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Size of the label, the checkboxes and the gaps: the checkboxes take it from the group.";
    };
    readonly "orientation": {
      readonly "values": readonly ["vertical", "horizontal"];
      readonly "default": "vertical";
      readonly "figma": "Orientation";
      readonly "description": "Vertical (a list, the default) or Horizontal (a row, only for two or three short options).";
      readonly "args": {
        readonly "vertical": {
          readonly "orientation": "vertical";
        };
        readonly "horizontal": {
          readonly "orientation": "horizontal";
        };
      };
    };
    readonly "invalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Invalid";
      readonly "description": "Shows the error message, always with the error icon, instead of the helper text, and the error border on every option. The message is required: colour alone can’t show an error.";
      readonly "args": {
        readonly "false": {
          readonly "isInvalid": false;
        };
        readonly "true": {
          readonly "isInvalid": true;
        };
      };
    };
    readonly "required": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Required";
      readonly "description": "At least one option must be checked: an asterisk after the group label, and a required check on submit.";
      readonly "args": {
        readonly "false": {
          readonly "isRequired": false;
        };
        readonly "true": {
          readonly "isRequired": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "disabled"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/stack-gap";
  }, {
    readonly "part": "items";
    readonly "property": "gap";
    readonly "token": "size/{size}/group-gap";
  }];
  readonly "a11y": {
    readonly "role": "group";
    readonly "requires": readonly ["A visible label (the group’s label), or aria-label", "An error message that says how to fix it, whenever it is invalid"];
    readonly "keyboard": readonly ["Tab moves between the checkboxes", "Space toggles"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a checkbox group when any combination of the options is valid, including none.";
      readonly "example": readonly [{
        readonly "label": "Notifications";
      }];
    }, {
      readonly "text": "Say in the helper text if at least one option is required.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use it when only one option may be chosen; use a radio group.";
    }, {
      readonly "text": "Don’t lay out more than three options horizontally.";
      readonly "example": readonly [{
        readonly "label": "Notifications";
        readonly "orientation": "horizontal";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Checkbox Group";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Checkbox Group";
  };
};
export default contract;
