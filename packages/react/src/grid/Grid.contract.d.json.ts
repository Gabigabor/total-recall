// Generated from Grid.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Grid";
  readonly "status": "beta";
  readonly "description": "The layout grid: 4 columns on small screens, 8 from sm, 12 from lg, with the gutters of each breakpoint. GridItems span columns, and the span can change at each breakpoint (span={{ base: 4, md: 4, lg: 6 }}).";
  readonly "category": "layout";
  readonly "anatomy": readonly ["container", "item"];
  readonly "props": {
    readonly "gap": {
      readonly "values": readonly ["gutter", "none", "2xs", "xs", "sm", "md", "lg", "xl"];
      readonly "default": "gutter";
      readonly "figma": "Gap";
      readonly "description": "Gutter: the layout grid’s gutter of each breakpoint (16 / 24px). Or a fixed gap from the spacing scale, the same at every size.";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "columns@base";
    readonly "token": "size/base/columns";
  }, {
    readonly "part": "container";
    readonly "property": "columns@sm";
    readonly "token": "size/sm/columns";
  }, {
    readonly "part": "container";
    readonly "property": "columns@md";
    readonly "token": "size/md/columns";
  }, {
    readonly "part": "container";
    readonly "property": "columns@lg";
    readonly "token": "size/lg/columns";
  }, {
    readonly "part": "container";
    readonly "property": "columns@xl";
    readonly "token": "size/xl/columns";
  }, {
    readonly "part": "container";
    readonly "property": "columns@2xl";
    readonly "token": "size/2xl/columns";
  }, {
    readonly "part": "container";
    readonly "property": "gap@base";
    readonly "token": "size/base/gutter";
    readonly "when": {
      readonly "gap": readonly ["gutter"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "gap@sm";
    readonly "token": "size/sm/gutter";
    readonly "when": {
      readonly "gap": readonly ["gutter"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "gap@md";
    readonly "token": "size/md/gutter";
    readonly "when": {
      readonly "gap": readonly ["gutter"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "gap@lg";
    readonly "token": "size/lg/gutter";
    readonly "when": {
      readonly "gap": readonly ["gutter"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "gap@xl";
    readonly "token": "size/xl/gutter";
    readonly "when": {
      readonly "gap": readonly ["gutter"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "gap@2xl";
    readonly "token": "size/2xl/gutter";
    readonly "when": {
      readonly "gap": readonly ["gutter"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/gap/{gap}";
    readonly "when": {
      readonly "gap": readonly ["none", "2xs", "xs", "sm", "md", "lg", "xl"];
    };
  }];
  readonly "a11y": {
    readonly "role": "none (divs); the content brings its own structure";
    readonly "requires": readonly ["Content in reading order: the grid only places it"];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Give every GridItem a span for the smallest screen first, then change it from a breakpoint up.";
    }, {
      readonly "text": "Let spans add up to the columns of each breakpoint (4, 8, 12).";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use the grid to lay out the inside of a component; components lay out themselves (and adapt to their container).";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Grid";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Foundation/Layout/Grid";
  };
};
export default contract;
