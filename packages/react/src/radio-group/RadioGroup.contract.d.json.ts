// Generated from RadioGroup.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "RadioGroup";
  readonly "status": "beta";
  readonly "description": "A labelled set of radios: the user picks exactly one option. Holds Radio items, the Form Label and the Form Helper Text (hint or error message).";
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
      readonly "description": "Size of the label, the radioes and the gaps: the radioes take it from the group.";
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
      readonly "description": "Shows the error message instead of the helper text, and the error border on every option.";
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
      readonly "description": "An option must be chosen: an asterisk after the group label, and a required check on submit.";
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
    readonly "role": "radiogroup";
    readonly "requires": readonly ["A visible label (the group’s label), or aria-label"];
    readonly "keyboard": readonly ["Tab moves into the group, to the selected radio", "Arrow keys move and select"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a radio group for two to about seven options when the user must pick one, and all options should be visible.";
      readonly "example": readonly [{
        readonly "label": "Delivery";
      }];
    }, {
      readonly "text": "Preselect the most common option when there is a safe default.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use radios for options that can be combined; use a checkbox group.";
    }, {
      readonly "text": "Don’t lay out more than three options horizontally.";
      readonly "example": readonly [{
        readonly "label": "Delivery";
        readonly "orientation": "horizontal";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Radio Group";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Radio Group";
  };
};
export default contract;
