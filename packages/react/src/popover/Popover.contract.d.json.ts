// Generated from Popover.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Popover";
  readonly "status": "beta";
  readonly "description": "An overlay surface that opens next to the element that opened it, for content that belongs to that element: a calendar for a date field, a short form, more options. It opens on the side of its trigger that placement names (top, bottom, start or end, aligned to the start, the centre or the end), flips to the other side when there isn’t room, and closes on Escape or a click outside. Menu, Select and Autocomplete use the same positioning without the surface (they draw their own).";
  readonly "category": "containers";
  readonly "anatomy": readonly ["container"];
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Padding inside the surface: Small 0.75rem (12px), Medium 1rem (16px), Large 1.5rem (24px).";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/surface/overlay";
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/border/default";
  }, {
    readonly "part": "container";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "container";
    readonly "property": "corner-radius";
    readonly "token": "size/overlay/border-radius";
  }, {
    readonly "part": "container";
    readonly "property": "padding";
    readonly "token": "size/{size}/padding";
  }, {
    readonly "part": "container";
    readonly "property": "color";
    readonly "token": "color/content/default";
  }];
  readonly "a11y": {
    readonly "role": "dialog when it holds a Dialog (React Aria DialogTrigger), named by its trigger or a heading";
    readonly "requires": readonly ["A trigger that opens it (a Button inside DialogTrigger)", "A Dialog inside, with an aria-label or a heading, when it holds interactive content"];
    readonly "keyboard": readonly ["Escape closes it and returns focus to the trigger", "Tab moves through its content"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Keep a popover’s content small and about the element that opened it.";
    }, {
      readonly "text": "Open it where it covers the least of what people need: below a field (bottom start), beside a button in a sidebar (end).";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t put a long form or several steps in a popover; use a side sheet or a modal.";
    }, {
      readonly "text": "Don’t open a popover from another popover.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Popover";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Containers/Popover";
  };
};
export default contract;
