// Generated from Checkbox.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Checkbox";
  readonly "status": "beta";
  readonly "description": "Turns one option on or off, or shows that some of a group is selected (indeterminate). Hovered, Pressed and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "control", "box", "mark", "label", "error-message", "state-overlay", "focus-ring"];
  readonly "icons": {
    readonly "mark": readonly ["check", "remove"];
  };
  readonly "components": {
    readonly "label": {
      readonly "component": "ControlLabel";
      readonly "props": {
        readonly "size": "{size}";
        readonly "required": "{required}";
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
      readonly "toggle": "Show error message";
      readonly "content": {
        readonly "prop": "errorMessage";
        readonly "default": "required with `isInvalid`";
        readonly "description": "What is wrong and how to fix it, e.g. “Accept the terms to continue.” Shown under the checkbox with the error icon while it is invalid. Without it, `isRequired` and `validate` show their own messages; in a Checkbox Group the group shows its message instead.";
      };
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "start";
      readonly "children": readonly ["control", "error-message"];
    };
    readonly "control": {
      readonly "children": readonly ["box", "label"];
    };
    readonly "box": {
      readonly "direction": "stack";
      readonly "children": readonly ["state-overlay", "mark", "focus-ring"];
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Box: Small 1rem (16px), Medium 1.25rem (20px), Large 1.5rem (24px).";
    };
    readonly "checked": {
      readonly "values": readonly ["unchecked", "checked", "indeterminate"];
      readonly "default": "unchecked";
      readonly "figma": "Checked";
      readonly "description": "Unchecked, Checked, or Indeterminate (part of a group is selected).";
      readonly "args": {
        readonly "unchecked": {
          readonly "isSelected": false;
          readonly "isIndeterminate": false;
        };
        readonly "checked": {
          readonly "isSelected": true;
          readonly "isIndeterminate": false;
        };
        readonly "indeterminate": {
          readonly "isIndeterminate": true;
        };
      };
    };
    readonly "invalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Invalid";
      readonly "description": "Shows the error border, e.g. when a required box is left unchecked. Always with the error message under it and its icon, because colour alone can’t show an error; in a Checkbox Group the group shows the message.";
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
      readonly "description": "It must be checked to go on (e.g. accepting the terms): an asterisk after the label, and a native required check on submit.";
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
    readonly "part": "control";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "box";
    readonly "property": "width";
    readonly "token": "size/{size}/indicator-size";
  }, {
    readonly "part": "box";
    readonly "property": "height";
    readonly "token": "size/{size}/indicator-size";
  }, {
    readonly "part": "box";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "box";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "box";
    readonly "property": "background";
    readonly "token": "color/surface/default";
    readonly "when": {
      readonly "checked": readonly ["unchecked"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "background";
    readonly "token": "color/checked/background";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "background";
    readonly "token": "color/invalid/background";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "background";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/border/default";
    readonly "when": {
      readonly "checked": readonly ["unchecked"];
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/checked/background";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/border/error";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "colors/border/disabled";
    readonly "when": {
      readonly "checked": readonly ["unchecked"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "mark";
    readonly "property": "color";
    readonly "token": "color/checked/content";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "mark";
    readonly "property": "color";
    readonly "token": "color/invalid/content";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "mark";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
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
    readonly "role": "checkbox";
    readonly "requires": readonly ["A visible label, or aria-label when the box stands alone", "An error message that says how to fix it, whenever it is invalid; it always comes with the error icon (WCAG 1.4.1, Use of Color)"];
    readonly "keyboard": readonly ["Space"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a checkbox for an option that takes effect when the form is submitted.";
      readonly "example": readonly [{
        readonly "checked": "checked";
        readonly "children": "Email me updates";
      }, {
        readonly "checked": "unchecked";
        readonly "children": "Text me updates";
      }];
    }, {
      readonly "text": "Use indeterminate on a parent box when only some of its children are checked.";
      readonly "example": readonly [{
        readonly "checked": "indeterminate";
        readonly "children": "All notifications";
      }];
    }, {
      readonly "text": "Say how to fix an error in the message under the checkbox; the icon comes with it.";
      readonly "example": readonly [{
        readonly "checked": "unchecked";
        readonly "invalid": "true";
        readonly "isInvalid": true;
        readonly "errorMessage": "Accept the terms to continue.";
        readonly "children": "I accept the terms";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a checkbox for a setting that applies at once; use a switch.";
      readonly "example": readonly [{
        readonly "checked": "checked";
        readonly "children": "Dark mode";
      }];
    }, {
      readonly "text": "Don’t write a negative label: checking “Don’t send emails” is hard to read.";
      readonly "example": readonly [{
        readonly "checked": "checked";
        readonly "children": "Don’t send me emails";
      }];
    }, {
      readonly "text": "Don’t show an error with a red outline alone: people who don’t see the red miss it.";
      readonly "example": readonly [{
        readonly "checked": "unchecked";
        readonly "invalid": "true";
        readonly "isInvalid": true;
        readonly "errorMessage": false;
        readonly "children": "I accept the terms";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Checkbox";
    readonly "stateProperty": "State";
    readonly "icons": {
      readonly "mark": {
        readonly "checked": {
          readonly "unchecked": "check";
          readonly "checked": "check";
          readonly "indeterminate": "remove";
        };
      };
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Checkbox";
  };
};
export default contract;
