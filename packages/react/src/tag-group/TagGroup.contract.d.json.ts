// Generated from TagGroup.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "TagGroup";
  readonly "status": "beta";
  readonly "description": "A set of Tags with an optional label and helper text. Tags can be selected (as filters) and removed (as chosen values); the arrow keys move between them.";
  readonly "category": "data-display";
  readonly "anatomy": readonly ["container", "label", "list", "item", "description"];
  readonly "components": {
    readonly "label": {
      readonly "component": "FormLabel";
      readonly "props": {
        readonly "size": "{size}";
      };
    };
    readonly "description": "FormHelperText";
    readonly "item": {
      readonly "component": "Tag";
      readonly "props": {
        readonly "size": "{size}";
      };
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Size of every tag and the gap between them.";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/stack-gap";
  }, {
    readonly "part": "list";
    readonly "property": "gap";
    readonly "token": "size/{size}/group-gap";
  }];
  readonly "a11y": {
    readonly "role": "grid of tags (React Aria TagGroup), named by its label";
    readonly "requires": readonly ["A label, or an aria-label, that says what the tags are", "A remove button label on removable tags (removeLabel)"];
    readonly "keyboard": readonly ["Arrow keys move between tags", "Space or Enter selects a selectable tag", "Delete or Backspace removes a removable tag"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use selectable tags to filter a list, with a label that says what they filter.";
      readonly "example": readonly [{
        readonly "label": "Categories";
        readonly "selectionMode": "multiple";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use tags as navigation or to run commands; use tabs or buttons.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Tag Group";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Data Display/Tag Group";
  };
};
export default contract;
