// Generated from Badge.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Badge";
  readonly "status": "beta";
  readonly "description": "A small status mark next to or on top of something: a short label (New, Beta), a count (3, 99+) or a dot (something unread). It isn’t interactive.";
  readonly "category": "feedback";
  readonly "anatomy": readonly ["container", "label"];
  readonly "props": {
    readonly "variant": {
      readonly "values": readonly ["neutral", "info", "success", "warning", "error"];
      readonly "default": "neutral";
      readonly "figma": "Variant";
      readonly "description": "Colour role: Neutral for plain counts and labels; Info, Success, Warning and Error when the badge reports a status.";
    };
    readonly "type": {
      readonly "values": readonly ["label", "count", "dot"];
      readonly "default": "label";
      readonly "figma": "Type";
      readonly "description": "Label: a word or two. Count: a number, shown as max+ above max (99+ by default). Dot: no text, give it an aria-label.";
    };
    readonly "size": {
      readonly "values": readonly ["small", "medium"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Height: Small 1rem (16px), Medium 1.25rem (20px). A dot is always 0.5rem (8px).";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/{variant}/bold/background";
  }, {
    readonly "part": "container";
    readonly "property": "corner-radius";
    readonly "token": "size/indicator-radius";
  }, {
    readonly "part": "container";
    readonly "property": "height";
    readonly "token": "size/{size}/indicator-height";
    readonly "when": {
      readonly "type": readonly ["label", "count"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "min-width";
    readonly "token": "size/{size}/indicator-height";
    readonly "when": {
      readonly "type": readonly ["label", "count"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/indicator-padding-x";
    readonly "when": {
      readonly "type": readonly ["label", "count"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "size";
    readonly "token": "size/dot-size";
    readonly "when": {
      readonly "type": readonly ["dot"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/{variant}/bold/content";
    readonly "when": {
      readonly "type": readonly ["label", "count"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "type": readonly ["label", "count"];
    };
  }];
  readonly "a11y": {
    readonly "role": "none (inline text); a dot is an img with an aria-label";
    readonly "requires": readonly ["A dot needs an aria-label that says what it marks", "Colour never carries the meaning alone: the label or the context says it"];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Keep a label to one or two words.";
      readonly "example": readonly [{
        readonly "type": "label";
        readonly "variant": "info";
        readonly "children": "Beta";
      }, {
        readonly "type": "label";
        readonly "variant": "success";
        readonly "children": "Paid";
      }];
    }, {
      readonly "text": "Cap large counts; the exact number belongs on the page it leads to.";
      readonly "example": readonly [{
        readonly "type": "count";
        readonly "variant": "error";
        readonly "count": 128;
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a badge as a button or a filter; use a tag or a button.";
      readonly "example": readonly [{
        readonly "type": "label";
        readonly "children": "Remove";
      }];
    }, {
      readonly "text": "Don’t write sentences in a badge; use an alert.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Badge";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Feedback/Badge";
  };
};
export default contract;
