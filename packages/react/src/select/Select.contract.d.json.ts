// Generated from Select.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Select";
  readonly "status": "beta";
  readonly "description": "Picks one option from a list that opens under the field. Hovered, Pressed and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "field", "value", "icon", "description", "error-message", "state-overlay", "focus-ring", "menu", "option"];
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Field and option height: Small 1.5rem (24px), Medium 2rem (32px), Large 2.75rem (44px).";
    };
    readonly "invalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Invalid";
      readonly "description": "Shows the error border and the error message instead of the helper text.";
      readonly "args": {
        readonly "false": {
          readonly "isInvalid": false;
        };
        readonly "true": {
          readonly "isInvalid": true;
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
    readonly "property": "gap";
    readonly "token": "size/label-gap";
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/form/label";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/disabled/label";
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
    readonly "part": "field";
    readonly "property": "height";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "field";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding-x";
  }, {
    readonly "part": "field";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "field";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "field";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "field";
    readonly "property": "background";
    readonly "token": "color/field/background";
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/field/border";
    readonly "when": {
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/invalid/border";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/disabled/border";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "color";
    readonly "token": "color/field/text";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "color";
    readonly "token": "color/disabled/label";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "placeholder-color";
    readonly "token": "color/field/placeholder";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "placeholder-color";
    readonly "token": "color/disabled/label";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/field/text";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/disabled/icon";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "description";
    readonly "property": "color";
    readonly "token": "color/form/description";
    readonly "when": {
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "description";
    readonly "property": "color";
    readonly "token": "color/disabled/label";
    readonly "when": {
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "description";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "invalid": readonly ["false"];
    };
  }, {
    readonly "part": "error-message";
    readonly "property": "color";
    readonly "token": "color/invalid/text";
    readonly "when": {
      readonly "invalid": readonly ["true"];
    };
  }, {
    readonly "part": "error-message";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "invalid": readonly ["true"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "color/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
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
    readonly "part": "menu";
    readonly "property": "background";
    readonly "token": "color/menu/background";
  }, {
    readonly "part": "menu";
    readonly "property": "border";
    readonly "token": "color/menu/border";
  }, {
    readonly "part": "menu";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "menu";
    readonly "property": "corner-radius";
    readonly "token": "size/menu/border-radius";
  }, {
    readonly "part": "menu";
    readonly "property": "padding";
    readonly "token": "size/menu/padding";
  }, {
    readonly "part": "option";
    readonly "property": "height";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "option";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding-x";
  }, {
    readonly "part": "option";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "option";
    readonly "property": "color";
    readonly "token": "color/field/text";
  }, {
    readonly "part": "option";
    readonly "property": "selected-background";
    readonly "token": "color/menu/selected";
  }, {
    readonly "part": "option";
    readonly "property": "hover-overlay";
    readonly "token": "color/state/hover";
  }];
  readonly "a11y": {
    readonly "role": "button + listbox";
    readonly "requires": readonly ["A visible label", "An error message that says what to choose"];
    readonly "keyboard": readonly ["Enter", "Space", "Arrow keys", "Escape"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a select for one choice from about 5 to 15 options; label it and say what to choose in the placeholder.";
      readonly "example": readonly [{
        readonly "label": "Country";
        readonly "placeholder": "Choose a country";
      }];
    }, {
      readonly "text": "Tell the user what to choose when nothing is selected.";
      readonly "example": readonly [{
        readonly "label": "Country";
        readonly "invalid": "true";
        readonly "isInvalid": true;
        readonly "errorMessage": "Choose the country you live in.";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a select for two or three options; show them all, e.g. as buttons or radio buttons.";
      readonly "example": readonly [{
        readonly "label": "Delivery";
        readonly "placeholder": "Standard or express";
      }];
    }, {
      readonly "text": "Don’t leave out the label and rely on the placeholder.";
      readonly "example": readonly [{
        readonly "label": "";
        readonly "placeholder": "Country";
        readonly "aria-label": "Country";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Select";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Select";
  };
};
export default contract;
