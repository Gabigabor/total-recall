// Generated from IconButton.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "IconButton";
  readonly "status": "beta";
  readonly "description": "A square button that shows only an icon. It always needs an aria-label, because there is no visible text.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "icon", "state-overlay", "focus-ring"];
  readonly "iconSlots": {
    readonly "icon": {
      readonly "prop": "icon";
      readonly "figma": "Icon";
      readonly "default": "add";
      readonly "description": "The only content, by name from the Icons page. Pick an icon that says the action; the aria-label says it in words.";
    };
  };
  readonly "props": {
    readonly "appearance": {
      readonly "values": readonly ["filled", "outlined", "text"];
      readonly "default": "filled";
      readonly "figma": "Appearance";
      readonly "description": "Emphasis: Filled (highest), Outlined (medium), Text (lowest).";
    };
    readonly "variant": {
      readonly "values": readonly ["primary", "neutral", "destructive", "inverse"];
      readonly "default": "primary";
      readonly "figma": "Variant";
      readonly "description": "Primary for the main action, Neutral for secondary actions, Destructive for actions that delete or can’t be undone, Inverse only on dark backgrounds (surface/inverse).";
    };
    readonly "size": {
      readonly "values": readonly ["xsmall", "small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Square: Extra small 1.25rem (20px), Small 1.5rem (24px), Medium 2rem (32px), Large 2.75rem (44px). Extra small is for buttons inside small fields; a button inside a field is always one size smaller than the field.";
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
    readonly "property": "height";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "container";
    readonly "property": "width";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "container";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "container";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
    readonly "when": {
      readonly "appearance": readonly ["outlined"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/{variant}/filled/background";
    readonly "when": {
      readonly "appearance": readonly ["filled"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/{variant}/outlined/border";
    readonly "when": {
      readonly "appearance": readonly ["outlined"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/{variant}/{appearance}/label";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
      readonly "variant": readonly ["primary", "destructive"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
      readonly "variant": readonly ["neutral"];
      readonly "appearance": readonly ["outlined", "text"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
      readonly "variant": readonly ["inverse"];
      readonly "appearance": readonly ["filled"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/inverse/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
      readonly "variant": readonly ["neutral"];
      readonly "appearance": readonly ["filled"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/inverse/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
      readonly "variant": readonly ["inverse"];
      readonly "appearance": readonly ["outlined", "text"];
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
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
      readonly "appearance": readonly ["filled"];
      readonly "variant": readonly ["primary", "neutral", "destructive"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "colors/border/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
      readonly "appearance": readonly ["outlined"];
      readonly "variant": readonly ["primary", "neutral", "destructive"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
      readonly "variant": readonly ["primary", "neutral", "destructive"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "colors/state/inverse/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
      readonly "appearance": readonly ["filled"];
      readonly "variant": readonly ["inverse"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "colors/state/inverse/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
      readonly "appearance": readonly ["outlined"];
      readonly "variant": readonly ["inverse"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "colors/state/inverse/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
      readonly "variant": readonly ["inverse"];
    };
  }];
  readonly "a11y": {
    readonly "role": "button";
    readonly "requires": readonly ["aria-label: the action in words, e.g. “Add item”, because the button shows no text"];
    readonly "keyboard": readonly ["Enter", "Space"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use an icon button for frequent, well-known actions in tight spaces, and give it an aria-label.";
      readonly "example": readonly [{
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "aria-label": "Add";
      }, {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "aria-label": "Add";
      }, {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "aria-label": "Add";
      }];
    }, {
      readonly "text": "Match the emphasis of the buttons around it: outlined next to outlined, text in toolbars.";
      readonly "example": readonly [{
        readonly "appearance": "outlined";
        readonly "variant": "neutral";
        readonly "aria-label": "Add";
      }, {
        readonly "appearance": "outlined";
        readonly "variant": "neutral";
        readonly "aria-label": "Add";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use an icon button for the main action of a view; use a Button with a label.";
      readonly "example": readonly [{
        readonly "appearance": "filled";
        readonly "variant": "primary";
        readonly "aria-label": "Add";
      }];
    }, {
      readonly "text": "Don’t leave out the aria-label: screen reader users hear only “button”.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Icon Button";
    readonly "stateProperty": "State";
    readonly "lockLightMode": {
      readonly "variant": readonly ["inverse"];
    };
  };
  readonly "storybook": {
    readonly "title": "Buttons/Icon Button";
  };
};
export default contract;
