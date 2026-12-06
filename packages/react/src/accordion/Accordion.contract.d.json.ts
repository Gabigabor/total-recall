// Generated from Accordion.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Accordion";
  readonly "status": "beta";
  readonly "description": "A stack of Accordion Items whose content the user shows and hides by section, to keep a long page short. One item open at a time, or several.";
  readonly "category": "containers";
  readonly "anatomy": readonly ["container", "item"];
  readonly "components": {
    readonly "item": {
      readonly "component": "AccordionItem";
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
      readonly "description": "Size of every item: header height, padding and text styles.";
    };
    readonly "multiple": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Multiple";
      readonly "description": "Allow several items open at once; otherwise opening one closes the others.";
      readonly "args": {
        readonly "false": {
          readonly "allowsMultipleExpanded": false;
        };
        readonly "true": {
          readonly "allowsMultipleExpanded": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "disabled"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/surface/default";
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
    readonly "token": "size/border-radius";
  }];
  readonly "a11y": {
    readonly "role": "a list of disclosures: each header is a button (aria-expanded) inside a heading, controlling its panel";
    readonly "requires": readonly ["Short, distinct item titles", "Set headingLevel to fit the page outline"];
    readonly "keyboard": readonly ["Tab moves between headers", "Enter / Space opens or closes"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use an accordion for long content that people scan by section, like FAQs or settings groups.";
      readonly "example": readonly [{
        readonly "multiple": "false";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t hide content everyone needs; put it on the page.";
    }, {
      readonly "text": "Don’t nest accordions.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Accordion";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Containers/Accordion";
  };
};
export default contract;
