// Generated from Menu.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Menu";
  readonly "status": "beta";
  readonly "description": "An overlay surface that lists items: actions to run (Menu) or options to choose from (MenuListBox, what a Select opens). It holds Menu Items, grouped by optional headed sections and separators.";
  readonly "category": "containers";
  readonly "anatomy": readonly ["container", "item", "section-header", "separator"];
  readonly "components": {
    readonly "item": {
      readonly "component": "MenuItem";
      readonly "props": {
        readonly "size": "{size}";
      };
      readonly "count": 2;
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "slot": "children";
      readonly "children": readonly ["section-header", "item", "separator", "item"];
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Size of the items inside: small 1.5rem (24px), medium 2rem (32px), large 2.75rem (44px) high. It also sets the widest the menu gets: 20rem (320px), 24rem (384px) or 30rem (480px).";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/surface/overlay";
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
    readonly "token": "size/overlay/border-radius";
  }, {
    readonly "part": "container";
    readonly "property": "padding";
    readonly "token": "size/overlay/padding";
  }, {
    readonly "part": "container";
    readonly "property": "max-width";
    readonly "token": "size/{size}/panel-width";
  }, {
    readonly "part": "section-header";
    readonly "property": "height";
    readonly "token": "size/{size}/row-height";
  }, {
    readonly "part": "section-header";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/inset";
  }, {
    readonly "part": "section-header";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
  }, {
    readonly "part": "section-header";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
  }, {
    readonly "part": "separator";
    readonly "property": "background";
    readonly "token": "color/border/default";
  }, {
    readonly "part": "separator";
    readonly "property": "height";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "separator";
    readonly "property": "margin-y";
    readonly "token": "size/overlay/padding";
  }];
  readonly "a11y": {
    readonly "role": "menu (actions) or listbox (options)";
    readonly "requires": readonly ["A trigger with a visible label or aria-label; the menu takes its name from it", "Every item has text, even when it shows an icon"];
    readonly "keyboard": readonly ["Arrow Up / Arrow Down", "Home / End", "Enter / Space", "Escape", "Arrow Right / Arrow Left open and close a submenu", "Typing a letter jumps to the first item that starts with it"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Group related actions in sections, and put destructive actions last, after a separator.";
    }, {
      readonly "text": "Keep item text short: a verb for actions (Edit, Duplicate), a noun for options.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t put more than about 10 to 15 items in one menu; split it into sections or use a searchable list.";
    }, {
      readonly "text": "Don’t nest more than one level of submenus.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Menu";
    readonly "text": {
      readonly "section-header": "Edit";
    };
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Containers/Menu";
  };
};
export default contract;
