// Generated from Switch.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Switch";
  readonly "status": "beta";
  readonly "description": "Turns a setting on or off at once, with no save step. Hovered, Pressed and Focused come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "track", "thumb", "label", "state-overlay", "focus-ring"];
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Track: Small 2rem × 1rem (32 × 16px), Medium 2.5rem × 1.25rem (40 × 20px), Large 3rem × 1.5rem (48 × 24px).";
    };
    readonly "selected": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Selected";
      readonly "description": "Off or on.";
      readonly "args": {
        readonly "false": {
          readonly "isSelected": false;
        };
        readonly "true": {
          readonly "isSelected": true;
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
    readonly "part": "track";
    readonly "property": "width";
    readonly "token": "size/{size}/track-width";
  }, {
    readonly "part": "track";
    readonly "property": "height";
    readonly "token": "size/{size}/control-size";
  }, {
    readonly "part": "track";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius-full";
  }, {
    readonly "part": "track";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "track";
    readonly "property": "background";
    readonly "token": "color/control/background";
    readonly "when": {
      readonly "selected": readonly ["false"];
    };
  }, {
    readonly "part": "track";
    readonly "property": "background";
    readonly "token": "color/control/selected/background";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "track";
    readonly "property": "background";
    readonly "token": "color/disabled/background";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "track";
    readonly "property": "border";
    readonly "token": "color/control/border";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "track";
    readonly "property": "border";
    readonly "token": "color/control/selected/background";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "track";
    readonly "property": "border";
    readonly "token": "color/disabled/border";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "track";
    readonly "property": "border";
    readonly "token": "color/disabled/background";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "thumb";
    readonly "property": "width";
    readonly "token": "size/{size}/thumb-size";
  }, {
    readonly "part": "thumb";
    readonly "property": "height";
    readonly "token": "size/{size}/thumb-size";
  }, {
    readonly "part": "thumb";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius-full";
  }, {
    readonly "part": "thumb";
    readonly "property": "inset";
    readonly "token": "size/control-inset";
  }, {
    readonly "part": "thumb";
    readonly "property": "fill";
    readonly "token": "color/control/border";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "thumb";
    readonly "property": "fill";
    readonly "token": "color/control/selected/mark";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "thumb";
    readonly "property": "fill";
    readonly "token": "color/disabled/icon";
    readonly "when": {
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
    readonly "role": "switch";
    readonly "requires": readonly ["A visible label that names the setting, or aria-label"];
    readonly "keyboard": readonly ["Space"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a switch for a setting that applies the moment it changes.";
      readonly "example": readonly [{
        readonly "selected": "true";
        readonly "isSelected": true;
        readonly "children": "Dark mode";
      }];
    }, {
      readonly "text": "Name the setting in the label, not the action: “Notifications”, not “Turn on notifications”.";
      readonly "example": readonly [{
        readonly "selected": "false";
        readonly "children": "Notifications";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a switch inside a form that is saved with a button; use a checkbox.";
      readonly "example": readonly [{
        readonly "selected": "true";
        readonly "isSelected": true;
        readonly "children": "I accept the terms";
      }];
    }, {
      readonly "text": "Don’t change the label to describe the current state (“On” / “Off”); the switch already shows it.";
      readonly "example": readonly [{
        readonly "selected": "true";
        readonly "isSelected": true;
        readonly "children": "On";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Switch";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Switch";
  };
};
export default contract;
