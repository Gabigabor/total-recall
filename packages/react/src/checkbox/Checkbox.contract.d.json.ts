// Generated from Checkbox.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Checkbox";
  readonly "status": "beta";
  readonly "description": "Turns one option on or off, or shows that some of a group is selected (indeterminate). Hovered, Pressed and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "box", "mark", "label", "state-overlay", "focus-ring"];
  readonly "icons": {
    readonly "mark": readonly ["check", "remove"];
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
      readonly "description": "Shows the error border, e.g. when a required box is left unchecked.";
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
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "box";
    readonly "property": "width";
    readonly "token": "size/{size}/control-size";
  }, {
    readonly "part": "box";
    readonly "property": "height";
    readonly "token": "size/{size}/control-size";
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
    readonly "token": "color/control/background";
    readonly "when": {
      readonly "checked": readonly ["unchecked"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "background";
    readonly "token": "color/control/selected/background";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "background";
    readonly "token": "color/disabled/background";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/control/border";
    readonly "when": {
      readonly "checked": readonly ["unchecked"];
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/control/selected/background";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/invalid/border";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/disabled/border";
    readonly "when": {
      readonly "checked": readonly ["unchecked"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "box";
    readonly "property": "border";
    readonly "token": "color/disabled/background";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "mark";
    readonly "property": "color";
    readonly "token": "color/control/selected/mark";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "mark";
    readonly "property": "color";
    readonly "token": "color/disabled/icon";
    readonly "when": {
      readonly "checked": readonly ["checked", "indeterminate"];
      readonly "state": readonly ["disabled"];
    };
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
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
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
  }];
  readonly "a11y": {
    readonly "role": "checkbox";
    readonly "requires": readonly ["A visible label, or aria-label when the box stands alone"];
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
      readonly "text": "Mark a required box as invalid if it’s left unchecked.";
      readonly "example": readonly [{
        readonly "checked": "unchecked";
        readonly "invalid": "true";
        readonly "isInvalid": true;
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
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Checkbox";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Checkbox";
  };
};
export default contract;
