// Generated from Select.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Select";
  readonly "status": "beta";
  readonly "description": "Picks one option from a list that opens under the field. The field is as wide as its longest option, so choosing another never moves it. Hovered, Pressed and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "field", "value", "icon", "description", "error-message", "state-overlay", "focus-ring", "menu", "option"];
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
        readonly "description": "What to choose, above the field. Without one, give the select an aria-label.";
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
        readonly "description": "Helper text under the field; the error message replaces it while the field is invalid.";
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
        readonly "description": "What to choose, e.g. “Choose the country you live in.” Shown under the field with the error icon while it is invalid. Without it, `isRequired` and `validate` show their own messages.";
      };
    };
    readonly "menu": {
      readonly "component": "Menu";
      readonly "props": {
        readonly "size": "{size}";
      };
      readonly "overlay": true;
    };
    readonly "option": {
      readonly "component": "MenuItem";
      readonly "props": {
        readonly "size": "{size}";
      };
      readonly "overlay": true;
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "children": readonly ["label", "field", "description", "error-message"];
    };
    readonly "field": {
      readonly "children": readonly ["state-overlay", "value", "icon", "focus-ring"];
      readonly "justify": "space-between";
    };
  };
  readonly "icons": {
    readonly "icon": readonly ["chevron-down"];
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Field and option height: small 1.5rem (24px), medium 2rem (32px), large 2.75rem (44px).";
    };
    readonly "isInvalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "description": "Shows the error border, e.g. when nothing is chosen but a choice is needed. Always with the error message in place of the helper text and its icon, because colour alone can’t show an error.";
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
    readonly "description": "Shown in the field while nothing is chosen: say what to choose. Never a replacement for the label.";
  }, {
    readonly "prop": "value";
    readonly "default": "none";
    readonly "description": "The chosen option’s `id`. Use `defaultValue` to only set how it starts.";
  }];
  readonly "states": readonly ["default", "hovered", "pressed", "focused", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "pressed": "pressed";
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
    readonly "token": "color/surface/default";
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/border/default";
    readonly "when": {
      readonly "isInvalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/border/error";
    readonly "when": {
      readonly "isInvalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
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
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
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
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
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
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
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
  }];
  readonly "a11y": {
    readonly "role": "button + listbox";
    readonly "requires": readonly ["A visible label, or aria-label when something next to the field already names it; a placeholder is not a label", "An error message that says what to choose, whenever it is invalid; it always comes with the error icon (WCAG 1.4.1, Use of Color)"];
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
    readonly "textProps": {
      readonly "value": {
        readonly "part": "value";
        readonly "color": "color";
        readonly "text": "Value";
        readonly "shown": true;
      };
      readonly "placeholder": {
        readonly "part": "value";
        readonly "color": "placeholder-color";
        readonly "text": "Placeholder";
        readonly "shown": false;
      };
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Select";
  };
};
export default contract;
