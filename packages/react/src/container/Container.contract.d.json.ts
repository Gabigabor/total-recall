// Generated from Container.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Container";
  readonly "status": "beta";
  readonly "description": "The page’s content column. Contained (default): as wide as the screen minus the page margins, never wider than the layout’s max width (80rem), centred. Full: as wide as the screen, with the page margins (no max width). Bleed: edge to edge, no margins, for full-width content such as a hero image, a banner or a map. The margins step up at the breakpoints (16, 24, 32, 48px) and stay the same between two.";
  readonly "category": "layout";
  readonly "anatomy": readonly ["container"];
  readonly "props": {
    readonly "width": {
      readonly "values": readonly ["contained", "full", "bleed"];
      readonly "default": "contained";
      readonly "figma": "Width";
      readonly "description": "Contained: the page margins and at most 80rem (1280px) wide, centred. Full: the page margins, no max width. Bleed: edge to edge, no margins and no max width.";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "max-width";
    readonly "token": "size/max-width";
    readonly "when": {
      readonly "width": readonly ["contained"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@base";
    readonly "token": "size/base/margin";
    readonly "when": {
      readonly "width": readonly ["contained", "full"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@sm";
    readonly "token": "size/sm/margin";
    readonly "when": {
      readonly "width": readonly ["contained", "full"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@md";
    readonly "token": "size/md/margin";
    readonly "when": {
      readonly "width": readonly ["contained", "full"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@lg";
    readonly "token": "size/lg/margin";
    readonly "when": {
      readonly "width": readonly ["contained", "full"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@xl";
    readonly "token": "size/xl/margin";
    readonly "when": {
      readonly "width": readonly ["contained", "full"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@2xl";
    readonly "token": "size/2xl/margin";
    readonly "when": {
      readonly "width": readonly ["contained", "full"];
    };
  }];
  readonly "a11y": {
    readonly "role": "none (a div); give it a landmark element with as=\"main\" when it is the page’s main content";
    readonly "requires": readonly [];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Wrap a page’s content in one Container, and put a Grid or Stacks inside it.";
    }, {
      readonly "text": "Use Bleed only for content that should touch the screen edges (an image, a map, a coloured band), and put a Contained Container inside it for any text.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t nest Containers; the margins would add up.";
    }, {
      readonly "text": "Don’t use Full for long text: lines that run across a wide screen are hard to read.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Container";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Foundation/Layout/Container";
  };
};
export default contract;
