// Generated from Textarea.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Textarea";
  readonly "status": "beta";
  readonly "description": "Several lines of text input (a message, a note, an address) with its label, helper text and error message. People can drag its bottom-right corner to make it taller. Hovered and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "field", "value", "resize-handle", "description", "error-message", "state-overlay", "focus-ring"];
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
        readonly "description": "What to enter, above the field. Without one, give the field an aria-label.";
      };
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
        readonly "description": "Helper text under the field: what to write, and any limit. The error message replaces it while the field is invalid.";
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
        readonly "description": "What is wrong and how to fix it, e.g. “Write at least one sentence, so we can help.” Shown under the field with the error icon while it is invalid. Without it, `isRequired` and `validate` show their own messages.";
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
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "children": readonly ["state-overlay", "value", "resize-handle", "focus-ring"];
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Padding and text size: small 0.25rem (4px) × 0.5rem (8px) with Body/Small, medium 0.5rem (8px) × 0.75rem (12px) with Body/Medium, large 0.75rem (12px) × 1rem (16px) with Body/Large.";
    };
    readonly "isInvalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "description": "Shows the error border, e.g. when the text is too short. Always with the error message in place of the helper text and its icon, because colour alone can’t show an error.";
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
  readonly "valueProps": readonly [{
    readonly "prop": "placeholder";
    readonly "default": "none";
    readonly "description": "An example of what to write, shown while the field is empty. Never a replacement for the label.";
  }, {
    readonly "prop": "value";
    readonly "default": "empty";
    readonly "description": "The text in the field. Use `defaultValue` to only set how it starts.";
  }, {
    readonly "prop": "rows";
    readonly "default": "3";
    readonly "description": "How many lines the field shows before its text scrolls. People can drag the bottom-right corner to make it taller.";
  }];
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
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding-x";
  }, {
    readonly "part": "field";
    readonly "property": "padding-y";
    readonly "token": "size/{size}/padding-y";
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
      readonly "isInvalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/border/error";
    readonly "when": {
      readonly "isInvalid": readonly ["true"];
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
    readonly "role": "textbox (multi-line)";
    readonly "requires": readonly ["A visible label, or aria-label when something next to the field already names it; a placeholder is not a label", "An error message that says how to fix the value, whenever it is invalid; it always comes with the error icon (WCAG 1.4.1, Use of Color)"];
    readonly "keyboard": readonly ["Tab", "Enter adds a new line"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Size it for the expected answer: a few rows for a note, more for a message.";
      readonly "example": readonly [{
        readonly "label": "Message";
        readonly "placeholder": "Tell us what happened";
        readonly "rows": 4;
      }];
    }, {
      readonly "text": "Say what to write, and any limit, in the helper text.";
      readonly "example": readonly [{
        readonly "label": "Delivery note";
        readonly "description": "For the courier, up to 200 characters.";
        readonly "rows": 3;
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a textarea for a single short value, like a name or an email; use a text field.";
      readonly "example": readonly [{
        readonly "label": "Email";
        readonly "rows": 3;
      }];
    }, {
      readonly "text": "Don’t use the placeholder as the label: it disappears as soon as the user types.";
      readonly "example": readonly [{
        readonly "label": "";
        readonly "placeholder": "Message";
        readonly "aria-label": "Message";
        readonly "rows": 3;
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Textarea";
    readonly "stateProperty": "State";
    readonly "textProps": {
      readonly "value": {
        readonly "part": "value";
        readonly "color": "color";
        readonly "text": "Value";
        readonly "shown": true;
        readonly "lines": 3;
      };
      readonly "placeholder": {
        readonly "part": "value";
        readonly "color": "placeholder-color";
        readonly "text": "Placeholder";
        readonly "shown": false;
        readonly "lines": 3;
      };
    };
    readonly "native": {
      readonly "resize-handle": {
        readonly "shape": "resize-grip";
        readonly "when": {
          readonly "state": readonly ["default", "hovered", "focused"];
        };
      };
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Textarea";
  };
};
export default contract;
