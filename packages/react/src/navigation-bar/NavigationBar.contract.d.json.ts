// Generated from NavigationBar.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "NavigationBar";
  readonly "status": "beta";
  readonly "description": "The main navigation of a site or app, across the top of the page: an optional brand (logo or product name), a list of Nav Links and optional actions at the end. Below a 48rem (768px) wide bar the links collapse behind a menu button and open as a stacked list under the bar.";
  readonly "category": "navigation";
  readonly "anatomy": readonly ["container", "brand", "list", "item", "actions", "menu-button"];
  readonly "components": {
    readonly "item": "NavLink";
    readonly "menu-button": "IconButton";
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Height of the bar: Small 3rem (48px), Medium 3.5rem (56px), Large 4rem (64px); also the size of every Nav Link and of the menu button.";
    };
    readonly "appearance": {
      readonly "values": readonly ["underline", "contained"];
      readonly "default": "underline";
      readonly "figma": "Appearance";
      readonly "description": "How the current link is marked: Underline, a primary line on the bar’s divider; Contained, a tinted background.";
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
    readonly "property": "min-height";
    readonly "token": "size/{size}/region-height";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/region-padding-x";
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/content-gap";
  }, {
    readonly "part": "list";
    readonly "property": "gap";
    readonly "token": "size/{size}/item-gap";
  }, {
    readonly "part": "actions";
    readonly "property": "gap";
    readonly "token": "size/{size}/item-gap";
  }];
  readonly "a11y": {
    readonly "role": "navigation landmark (<nav>) holding a list of links";
    readonly "requires": readonly ["An aria-label that names the navigation, e.g. “Main”, when the page has more than one", "isCurrent on the link of the page the user is on"];
    readonly "keyboard": readonly ["Tab / Shift+Tab move through the brand, the links and the actions", "Narrow bar: Enter or Space on the menu button opens and closes the links; Escape closes them and returns to the button"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Put the few top-level pages of the site in the bar, five to seven at most, in a fixed order.";
      readonly "example": readonly [{
        readonly "appearance": "underline";
      }];
    }, {
      readonly "text": "Use the contained appearance where the bar sits on a coloured or busy background and a line would be hard to see.";
      readonly "example": readonly [{
        readonly "appearance": "contained";
      }];
    }];
    readonly "dont": readonly [{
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
