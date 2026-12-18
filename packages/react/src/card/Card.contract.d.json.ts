// Generated from Card.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Card";
  readonly "status": "beta";
  readonly "description": "A container that groups related content and actions about one subject on the page: an optional title and description, the content, and a footer for actions. It fills the width of its parent.";
  readonly "category": "containers";
  readonly "anatomy": readonly ["container", "header", "title", "description", "content", "footer", "action"];
  readonly "components": {
    readonly "action": {
      readonly "component": "Button";
      readonly "props": {
        readonly "size": "{size}";
      };
      readonly "count": 2;
      readonly "each": readonly [{
        readonly "appearance": "filled";
        readonly "variant": "primary";
        readonly "children": "Open report";
      }, {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "children": "Share";
      }];
    };
  };
  readonly "parts": {
    readonly "title": {
      readonly "toggle": "showTitle";
      readonly "content": {
        readonly "prop": "title";
        readonly "default": "none";
        readonly "description": "The card’s heading: what the card is about, in a few words.";
      };
    };
    readonly "description": {
      readonly "toggle": "showDescription";
      readonly "content": {
        readonly "prop": "description";
        readonly "default": "none";
        readonly "description": "A short line under the title, such as a date or a status.";
      };
    };
    readonly "content": {
      readonly "content": {
        readonly "prop": "children";
        readonly "default": "none";
        readonly "description": "The content: text, a list, a picture or other components.";
      };
    };
    readonly "footer": {
      readonly "toggle": "showFooter";
      readonly "content": {
        readonly "prop": "footer";
        readonly "default": "none";
        readonly "description": "Actions at the bottom: one or two Buttons in the card’s size. They wrap onto a new row when the card is narrow.";
      };
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "children": readonly ["header", "content", "footer"];
    };
    readonly "header": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "children": readonly ["title", "description"];
    };
    readonly "content": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "slot": "children";
      readonly "children": readonly ["text"];
    };
    readonly "footer": {
      readonly "direction": "horizontal";
      readonly "align": "center";
      readonly "wrap": true;
      readonly "slot": "footer";
      readonly "children": readonly ["action"];
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Padding and gaps: small 0.75rem (12px), medium 1rem (16px), large 1.5rem (24px) padding; the title and text styles follow.";
    };
  };
  readonly "valueProps": readonly [{
    readonly "prop": "headingLevel";
    readonly "default": "3";
    readonly "description": "The heading level of the title (2 to 6), to fit the page outline. It doesn’t change how the title looks.";
  }];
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
    readonly "requires": readonly ["The title is a heading (h3 by default); set headingLevel to fit the page outline", "Interactive content inside is focusable on its own; the card itself is not a button or a link"];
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
    readonly "text": {
      readonly "title": "Monthly report";
      readonly "description": "Updated 2 hours ago";
      readonly "content": "Revenue grew 12% compared to last month.";
    };
  };
  readonly "storybook": {
    readonly "title": "Containers/Card";
  };
};
export default contract;
