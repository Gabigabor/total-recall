// Generated from Card.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Card";
  readonly "status": "beta";
  readonly "description": "A container that groups related content and actions about one subject on the page: an optional title and description, the content, and a footer for actions.";
  readonly "category": "containers";
  readonly "anatomy": readonly ["container", "title", "description", "content", "footer"];
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Padding and gaps: Small 0.75rem (12px), Medium 1rem (16px), Large 1.5rem (24px) padding; the title and text styles follow.";
    };
  };
  readonly "states": readonly ["default"];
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
  }, {
    readonly "part": "container";
    readonly "property": "padding";
    readonly "token": "size/{size}/padding";
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "title";
    readonly "property": "color";
    readonly "token": "color/content/default";
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "description";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
  }, {
    readonly "part": "description";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "description";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "description";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "content";
    readonly "property": "color";
    readonly "token": "color/content/default";
  }, {
    readonly "part": "content";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "content";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "content";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "footer";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }];
  readonly "a11y": {
    readonly "role": "none (an article or region only when the content needs a landmark)";
    readonly "requires": readonly ["The title is a heading (h3 by default; set headingLevel to fit the page outline)", "Interactive content inside is focusable on its own; the card itself is not a button"];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a card for one subject with a short summary and at most two actions.";
      readonly "example": readonly [{
        readonly "title": "Monthly report";
        readonly "description": "Updated 2 hours ago";
        readonly "children": "Revenue grew 12% compared to last month.";
      }];
    }, {
      readonly "text": "Keep cards in a set the same size, so they line up in a grid.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t put a card inside another card; use a divider or a section heading.";
    }, {
      readonly "text": "Don’t make the whole card a link and also put buttons in it.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Card";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Containers/Card";
  };
};
export default contract;
