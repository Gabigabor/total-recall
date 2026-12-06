// Generated from NavLink.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "NavLink";
  readonly "status": "beta";
  readonly "description": "A link to a page of the site or app: a label (and an optional icon) that navigates when pressed. The link to the page the user is on is the current one, marked by the indicator line (underline) or the selected background (contained). Used in a Navigation Bar; in its collapsed menu the links stack.";
  readonly "category": "navigation";
  readonly "anatomy": readonly ["container", "state-overlay", "icon", "label", "indicator", "focus-ring"];
  readonly "iconSlots": {
    readonly "icon": {
      readonly "prop": "icon";
      readonly "figma": "Icon";
      readonly "toggle": "Show icon";
      readonly "default": "settings";
      readonly "description": "Icon before the label, by name from the Icons page. Use icons on every link of a bar or on none.";
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Height: Small 2rem (32px), Medium 2.5rem (40px), Large 3rem (48px). In a Navigation Bar the bar sets it.";
    };
    readonly "appearance": {
      readonly "values": readonly ["underline", "contained"];
      readonly "default": "underline";
      readonly "figma": "Appearance";
      readonly "description": "How the current link is marked: Underline, a primary line along the link; Contained, a tinted background. In a Navigation Bar the bar sets it.";
    };
    readonly "current": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Current";
      readonly "description": "The link to the page the user is on (aria-current=\"page\"): default content colour and the indicator or selected background; the others use the subtle content colour.";
      readonly "args": {
        readonly "false": {
          readonly "isCurrent": false;
        };
        readonly "true": {
          readonly "isCurrent": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "hovered", "pressed", "focused", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "pressed": "pressed";
    readonly "focused": "focus";
  };
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "height";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding-x";
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "container";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/selected/background";
    readonly "when": {
      readonly "appearance": readonly ["contained"];
      readonly "current": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "appearance": readonly ["contained"];
      readonly "current": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
    readonly "when": {
      readonly "current": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "current": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
    readonly "when": {
      readonly "current": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "current": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "indicator";
    readonly "property": "fill";
    readonly "token": "color/selected/indicator";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
      readonly "current": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "indicator";
    readonly "property": "fill";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
      readonly "current": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "indicator";
    readonly "property": "thickness";
    readonly "token": "size/indicator-thickness";
    readonly "when": {
      readonly "appearance": readonly ["underline"];
      readonly "current": readonly ["true"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "stroke";
    readonly "token": "colors/focus-ring";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "stroke-width";
    readonly "token": "sizes/focus-ring/width";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "offset";
    readonly "token": "sizes/focus-ring/offset";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }];
  readonly "a11y": {
    readonly "role": "link (an <a href>); the current page’s link has aria-current=\"page\"";
    readonly "requires": readonly ["A short visible label", "An href to the page"];
    readonly "keyboard": readonly ["Tab / Shift+Tab move between links", "Enter follows the link"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a nav link to go to another page; mark the link of the page the user is on as current.";
      readonly "example": readonly [{
        readonly "current": "true";
        readonly "children": "Products";
        readonly "showIcon": false;
      }];
    }, {
      readonly "text": "Keep labels short, one or two words, and name the page they open.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a nav link to run an action, like signing out or saving; use a button.";
      readonly "example": readonly [{
        readonly "current": "false";
        readonly "children": "Save";
        readonly "showIcon": false;
      }];
    }, {
      readonly "text": "Don’t use nav links to switch views inside one page; use tabs.";
    }, {
      readonly "text": "Don’t use a menu (Menu, Menu Item) for site navigation: a menu is for commands, and screen readers announce it as one.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Nav Link";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Navigation/Nav Link";
  };
};
export default contract;
