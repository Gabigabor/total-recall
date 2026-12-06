// Generated from TextField.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "TextField";
  readonly "status": "beta";
  readonly "description": "A single line of text input with its label, helper text and error message. Hovered and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "field", "value", "description", "error-message", "state-overlay", "focus-ring"];
  readonly "components": {
    readonly "label": {
      readonly "component": "FormLabel";
      readonly "props": {
        readonly "size": "{size}";
        readonly "required": "{required}";
      };
    };
    readonly "description": {
      readonly "component": "FormHelperText";
      readonly "props": {
        readonly "invalid": "false";
      };
      readonly "when": {
        readonly "invalid": readonly ["false"];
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
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "children": readonly ["label", "field", "description", "error-message"];
    };
    readonly "field": {
      readonly "children": readonly ["state-overlay", "value", "focus-ring"];
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Field height: Small 1.5rem (24px), Medium 2rem (32px), Large 2.75rem (44px).";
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
    readonly "required": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Required";
      readonly "description": "It must be filled in: an asterisk after the label, and a required check on submit (the error message then says what is missing).";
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
  readonly "states": readonly ["default", "hovered", "focused", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "focused": "focus";
  };
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/stack-gap";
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
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "field";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "field";
    readonly "property": "background";
    readonly "token": "color/surface/default";
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/border/default";
    readonly "when": {
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/border/error";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "colors/border/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "placeholder-color";
    readonly "token": "color/content/placeholder";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "value";
    readonly "property": "placeholder-color";
    readonly "token": "colors/surface/on-surface/disabled";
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
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/hover";
    readonly "when": {
      readonly "state": readonly ["hovered"];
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
    readonly "role": "textbox";
    readonly "requires": readonly ["A visible label (not just a placeholder)", "An error message that says how to fix the value"];
    readonly "keyboard": readonly ["Tab"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Always show a label above the field; use the placeholder only for an example value.";
      readonly "example": readonly [{
        readonly "label": "Email";
        readonly "placeholder": "name@example.com";
      }];
    }, {
      readonly "text": "Say how to fix an invalid value in the error message.";
      readonly "example": readonly [{
        readonly "label": "Email";
        readonly "defaultValue": "name@";
        readonly "invalid": "true";
        readonly "isInvalid": true;
        readonly "errorMessage": "Add the part after @, e.g. name@example.com.";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use the placeholder as the label: it disappears as soon as the user types.";
      readonly "example": readonly [{
        readonly "label": "";
        readonly "placeholder": "Email";
        readonly "aria-label": "Email";
      }];
    }, {
      readonly "text": "Don’t write an error that only says something is wrong.";
      readonly "example": readonly [{
        readonly "label": "Email";
        readonly "defaultValue": "name@";
        readonly "invalid": "true";
        readonly "isInvalid": true;
        readonly "errorMessage": "Invalid input.";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Text Field";
    readonly "stateProperty": "State";
    readonly "text": {
      readonly "value": "Value";
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Text Field";
  };
};
export default contract;
