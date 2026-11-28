// Generated from TextField.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "TextField";
  readonly "status": "beta";
  readonly "description": "A single line of text input with its label, helper text and error message. Hovered and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "field", "value", "description", "error-message", "state-overlay", "focus-ring"];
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
  };
  readonly "states": readonly ["default", "hovered", "focused", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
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
      readonly "state": readonly ["default", "hovered", "focused"];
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
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/invalid/border";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "focused"];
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
      readonly "state": readonly ["default", "hovered", "focused"];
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
      readonly "state": readonly ["default", "hovered", "focused"];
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
    readonly "part": "description";
    readonly "property": "color";
    readonly "token": "color/form/description";
    readonly "when": {
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "focused"];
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
    readonly "token": "color/state/hover";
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
  };
  readonly "storybook": {
    readonly "title": "Inputs/Text Field";
  };
};
export default contract;
