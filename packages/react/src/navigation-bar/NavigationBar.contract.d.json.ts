// Generated from NavigationBar.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "NavigationBar";
  readonly "status": "beta";
  readonly "description": "The main navigation of a site or app: a row of Nav Links to its top-level pages, and nothing else. A brand, actions, a background or a divider belong to the page header it sits in. When the links don’t fit, they wrap.";
  readonly "category": "navigation";
  readonly "anatomy": readonly ["container", "list", "item"];
  readonly "components": {
    readonly "item": {
      readonly "component": "NavLink";
      readonly "props": {
        readonly "size": "{size}";
        readonly "appearance": "{appearance}";
      };
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Size of every Nav Link (height Small 2rem (32px), Medium 2.5rem (40px), Large 3rem (48px)) and the gap between them.";
    };
    readonly "appearance": {
      readonly "values": readonly ["underline", "contained"];
      readonly "default": "underline";
      readonly "figma": "Appearance";
      readonly "description": "How the current link is marked: Underline, a primary line under it; Contained, a tinted background.";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "list";
    readonly "property": "gap";
    readonly "token": "size/{size}/item-gap";
  }];
  readonly "a11y": {
    readonly "role": "navigation landmark (<nav>) holding a list of links";
    readonly "requires": readonly ["An aria-label that names the navigation, e.g. “Main”, when the page has more than one", "isCurrent on the link of the page the user is on"];
    readonly "keyboard": readonly ["Tab / Shift+Tab move between the links", "Enter follows a link"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Put the few top-level pages of the site in the bar, five to seven at most, in a fixed order.";
      readonly "example": readonly [{
        readonly "appearance": "underline";
      }];
    }, {
      readonly "text": "Use the contained appearance where the header behind the bar is coloured or busy and a line would be hard to see.";
      readonly "example": readonly [{
        readonly "appearance": "contained";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t put a logo, a search field or account actions in the bar; they go in the page header beside it.";
    }, {
      readonly "text": "Don’t build the main navigation from a Menu: it is for commands, and keyboard and screen-reader users expect links.";
    }, {
      readonly "text": "Don’t put more than one navigation bar on a page; use tabs or a side navigation for the next level.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Navigation Bar";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Navigation/Navigation Bar";
  };
};
export default contract;
