// Generated from RadioGroup.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "RadioGroup";
  readonly "status": "beta";
  readonly "description": "A set of radios: the user picks exactly one option. Holds Radio items, with an optional Form Label above and Form Helper Text (hint or error message) below.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "items", "item", "description", "error-message"];
  readonly "components": {
    readonly "label": {
      readonly "component": "FormLabel";
      readonly "props": {
        readonly "size": "{size}";
        readonly "isRequired": "{isRequired}";
      };
      readonly "toggle": "showLabel";
      readonly "content": {
        readonly "prop": "label";
        readonly "default": "none";
        readonly "description": "The group’s title, above the options. Optional: without one, give the group an aria-label.";
      };
    };
    readonly "item": {
      readonly "component": "Radio";
      readonly "props": {
        readonly "size": "{size}";
        readonly "isInvalid": "{isInvalid}";
      };
      readonly "count": 2;
    };
    readonly "description": {
      readonly "component": "FormHelperText";
      readonly "props": {
        readonly "isInvalid": "false";
      };
      readonly "when": {
        readonly "isInvalid": readonly ["false"];
      };
      readonly "toggle": "showDescription";
      readonly "content": {
        readonly "prop": "description";
        readonly "default": "none";
        readonly "description": "Helper text under the options; the error message replaces it while the group is invalid.";
      };
    };
    readonly "error-message": {
      readonly "component": "FormHelperText";
      readonly "props": {
        readonly "isInvalid": "true";
      };
      readonly "when": {
        readonly "isInvalid": readonly ["true"];
      };
      readonly "content": {
        readonly "prop": "errorMessage";
        readonly "default": "required with `isInvalid`";
        readonly "description": "What is wrong and how to fix it, e.g. “Choose a delivery option.” Shown once, under the options, with the error icon while the group is invalid. Without it, `isRequired` and `validate` show their own messages.";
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
      readonly "slot": "children";
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Size of the label, the radios and the gaps: the radios take it from the group.";
    };
    readonly "orientation": {
      readonly "values": readonly ["vertical", "horizontal"];
      readonly "default": "vertical";
      readonly "description": "vertical (a list, the default) or horizontal (a row, only for two or three short options).";
      readonly "args": {
        readonly "vertical": {
          readonly "orientation": "vertical";
        };
        readonly "horizontal": {
          readonly "orientation": "horizontal";
        };
      };
    };
    readonly "isInvalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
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
    readonly "isRequired": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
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
  readonly "valueProps": readonly [{
    readonly "prop": "defaultValue";
    readonly "default": "none";
    readonly "description": "The option that is chosen at the start: its `value`. Without it, no option is. Leave it out for a payment method or consent, so people decide for themselves. To control the choice in code, use `value` and `onChange` instead.";
  }];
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
    readonly "requires": readonly ["A visible label (the group’s label), or aria-label", "An error message that says how to fix it, whenever it is invalid"];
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
      readonly "example": readonly [{
        readonly "label": "Receipt";
        readonly "description": "You can change this later.";
        readonly "options": "By email, On paper";
        readonly "defaultValue": "By email";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use radios for options that can be combined; use a checkbox group.";
      readonly "example": readonly [{
        readonly "label": "Notifications";
        readonly "description": "Choose how we let you know about your orders.";
        readonly "options": "Email, Text message, Push notification";
        readonly "defaultValue": "Email";
      }];
    }, {
      readonly "text": "Don’t lay out more than three options horizontally.";
      readonly "example": readonly [{
        readonly "label": "Delivery";
        readonly "orientation": "horizontal";
        readonly "options": "Standard, Express, Pick-up point, Parcel locker, Evening";
      }];
    }, {
      readonly "text": "Don’t choose a payment method or consent for people: they have to decide it themselves.";
      readonly "example": readonly [{
        readonly "label": "Payment method";
        readonly "description": "You can change it until the order ships.";
        readonly "options": "Card, Bank transfer, Cash on delivery";
        readonly "defaultValue": "Card";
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
