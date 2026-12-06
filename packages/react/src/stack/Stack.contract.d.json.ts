// Generated from Stack.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Stack";
  readonly "status": "beta";
  readonly "description": "Items in a row or a column with an even gap from the spacing scale: the everyday layout inside a page section (a form’s fields, a row of buttons, a card’s content).";
  readonly "category": "layout";
  readonly "anatomy": readonly ["container"];
  readonly "props": {
    readonly "direction": {
      readonly "values": readonly ["vertical", "horizontal"];
      readonly "default": "vertical";
      readonly "figma": "Direction";
      readonly "description": "Vertical: one item under the other. Horizontal: side by side (they wrap with wrap).";
    };
    readonly "gap": {
      readonly "values": readonly ["none", "2xs", "xs", "sm", "md", "lg", "xl"];
      readonly "default": "md";
      readonly "figma": "Gap";
      readonly "description": "The space between items, from the spacing scale: none 0, 2xs 4, xs 8, sm 12, md 16, lg 24, xl 32px.";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/gap/{gap}";
  }];
  readonly "a11y": {
    readonly "role": "none (a div); use as=\"ul\" with list items for a list";
    readonly "requires": readonly ["Content in reading order"];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use one gap per stack, and nest stacks for a different rhythm.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t add margins to the items of a stack; the gap does the spacing.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Stack";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Foundation/Layout/Stack";
  };
};
export default contract;
