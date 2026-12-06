// Generated from Container.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Container";
  readonly "status": "beta";
  readonly "description": "The page’s content column: as wide as the screen minus the page margins, never wider than the layout’s max width (80rem), centred. The margins grow with the breakpoints (16, 24, 32, 48px).";
  readonly "category": "layout";
  readonly "anatomy": readonly ["container"];
  readonly "props": {

  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "max-width";
    readonly "token": "size/max-width";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@base";
    readonly "token": "size/base/margin";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@sm";
    readonly "token": "size/sm/margin";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@md";
    readonly "token": "size/md/margin";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@lg";
    readonly "token": "size/lg/margin";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@xl";
    readonly "token": "size/xl/margin";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x@2xl";
    readonly "token": "size/2xl/margin";
  }];
  readonly "a11y": {
    readonly "role": "none (a div); give it a landmark element with as=\"main\" when it is the page’s main content";
    readonly "requires": readonly [];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Wrap a page’s content in one Container, and put a Grid or Stacks inside it.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t nest Containers; the margins would add up.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Container";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Layout/Container";
  };
};
export default contract;
