// Generated from CheckboxGroup.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "CheckboxGroup";
  readonly "status": "beta";
  readonly "description": "A set of checkboxes: the user picks any number of options. Holds Checkbox items, with an optional Form Label above and Form Helper Text (hint or error message) below.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "items", "item", "description", "error-message"];
  readonly "components": {
    readonly "label": {
      readonly "component": "FormLabel";
      readonly "props": {
        readonly "size": "{size}";
        readonly "required": "{required}";
      };
      readonly "toggle": "Show label";
      readonly "content": {
        readonly "prop": "label";
        readonly "default": "none";
        readonly "description": "The group’s title, above the options. Optional: without one, give the group an aria-label.";
      };
    };
    readonly "item": {
      readonly "component": "Checkbox";
      readonly "props": {
        readonly "size": "{size}";
        readonly "invalid": "{invalid}";
      };
      readonly "count": 3;
      readonly "hide": readonly ["error-message"];
    };
    readonly "description": {
      readonly "component": "FormHelperText";
      readonly "props": {
        readonly "invalid": "false";
      };
      readonly "when": {
        readonly "invalid": readonly ["false"];
      };
      readonly "toggle": "Show description";
      readonly "content": {
        readonly "prop": "description";
        readonly "default": "none";
        readonly "description": "Helper text under the options; the error message replaces it while the group is invalid.";
      };
    };
    readonly "error-message": {
      readonly "component": "FormHelperText";
      readonly "props": {
        readonly "invalid": "true";
      };
      readonly "when": {
        readonly "invalid": readonly ["true"];
      };
      readonly "content": {
        readonly "prop": "errorMessage";
        readonly "default": "required with `isInvalid`";
        readonly "description": "What is wrong and how to fix it, e.g. “Choose at least one way to be notified.” Shown once, under the options, with the error icon while the group is invalid. Without it, `isRequired` and `validate` show their own messages.";
      };
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "start";
      readonly "children": readonly ["label", "items", "description", "error-message"];
    };
    readonly "items": {
      readonly "direction": "{orientation}";
      readonly "align": "start";
      readonly "children": readonly ["item"];
      readonly "slot": "Options";
    };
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
      readonly "example": readonly [{
        readonly "label": "Notifications";
        readonly "description": "Choose at least one.";
        readonly "required": "true";
        readonly "isRequired": true;
        readonly "checked": "";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use it when only one option may be chosen; use a radio group.";
      readonly "example": readonly [{
        readonly "label": "Delivery";
        readonly "description": "Choose one.";
        readonly "options": "Standard, Express, Pick-up point";
        readonly "checked": "Standard";
      }];
    }, {
      readonly "text": "Don’t lay out more than three options horizontally.";
      readonly "example": readonly [{
        readonly "label": "Notifications";
        readonly "orientation": "horizontal";
        readonly "options": "Email, Text message, Push notification, Phone call, Post";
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
