// Generated from Radio.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Radio";
  readonly "status": "beta";
  readonly "description": "One option in a Radio Group: a heavy ring around a dot shows the chosen one. Hovered, Pressed and Focused come from React Aria; size and isInvalid come from the group, and so does isSelected, from its value.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "circle", "label", "state-overlay", "focus-ring"];
  readonly "components": {
    readonly "label": {
      readonly "component": "ControlLabel";
      readonly "props": {
        readonly "size": "{size}";
      };
    };
  };
  readonly "layout": {
    readonly "circle": {
      readonly "direction": "stack";
      readonly "children": readonly ["state-overlay", "focus-ring"];
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Circle: small 1rem (16px), medium 1.25rem (20px), large 1.5rem (24px). Set on the Radio Group.";
    };
    readonly "isSelected": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "description": "The chosen option: a heavy ring in the selection colour around the dot. Not set on the radio itself: it is the one whose value is the group’s value.";
      readonly "args": {
        readonly "false": {
          readonly "isSelected": false;
        };
        readonly "true": {
          readonly "isSelected": true;
        };
      };
    };
    readonly "isInvalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "description": "Shows the error colour on the ring. Set on the Radio Group, which shows the error message under the options with its icon, because colour alone can’t show an error.";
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
  readonly "valueProps": readonly [{
    readonly "prop": "value";
    readonly "default": "required";
    readonly "description": "What the form sends when this option is chosen. Every option in a group has its own.";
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
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "circle";
    readonly "property": "width";
    readonly "token": "size/{size}/indicator-size";
  }, {
    readonly "part": "circle";
    readonly "property": "height";
    readonly "token": "size/{size}/indicator-size";
  }, {
    readonly "part": "circle";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius-full";
  }, {
    readonly "part": "circle";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "border-width";
    readonly "token": "size/border-width-heavy";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "background";
    readonly "token": "color/surface/default";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "background";
    readonly "token": "color/checked/content";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "background";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "border";
    readonly "token": "color/border/default";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
      readonly "isInvalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "border";
    readonly "token": "color/checked/background";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "isInvalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "border";
    readonly "token": "color/border/error";
    readonly "when": {
      readonly "isInvalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "border";
    readonly "token": "colors/border/disabled";
    readonly "when": {
      readonly "isSelected": readonly ["false"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "circle";
    readonly "property": "border";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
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
    readonly "role": "radio";
    readonly "requires": readonly ["Inside a Radio Group", "A visible label, or aria-label"];
    readonly "keyboard": readonly ["Arrow keys (within the group)", "Space"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Label each option with a few words that are easy to tell apart.";
      readonly "example": readonly [{
        readonly "isSelected": true;
        readonly "children": "Standard delivery";
      }, {
        readonly "isSelected": false;
        readonly "children": "Express delivery";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a single radio on its own; use a checkbox.";
      readonly "example": readonly [{
        readonly "isSelected": false;
        readonly "children": "I agree";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Radio";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Radio";
  };
};
export default contract;
