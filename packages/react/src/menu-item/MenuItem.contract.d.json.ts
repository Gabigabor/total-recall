// Generated from MenuItem.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "MenuItem";
  readonly "status": "beta";
  readonly "description": "One row in a Menu: an action to run (MenuItem) or an option to choose (MenuOption). It can show an icon before the text, a check mark when selected and a chevron when it opens a submenu; destructive items are red. Hovered, Focused and Pressed come from React Aria.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "state-overlay", "icon", "label", "check", "submenu-icon"];
  readonly "icons": {
    readonly "check": readonly ["check"];
    readonly "submenu-icon": readonly ["chevron-right"];
  };
  readonly "iconSlots": {
    readonly "icon": {
      readonly "prop": "icon";
      readonly "toggle": "showIcon";
      readonly "default": "edit";
      readonly "description": "Icon before the text, by name from the Icons page. Use icons for every item of a menu or for none.";
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "children": readonly ["state-overlay", "icon", "label", "check", "submenu-icon"];
      readonly "grow": "label";
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Height: small 1.5rem (24px), medium 2rem (32px), large 2.75rem (44px). Inside a Menu it follows the Menu’s size.";
    };
    readonly "variant": {
      readonly "values": readonly ["neutral", "destructive"];
      readonly "default": "neutral";
      readonly "description": "neutral for most items, destructive for actions that delete or can’t be undone.";
    };
    readonly "isSelected": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "description": "The chosen option: the selected background and a check mark. Set by the Menu’s selectedKeys.";
      readonly "args": {
        readonly "false": {
          readonly "isSelected": false;
        };
        readonly "true": {
          readonly "isSelected": true;
        };
      };
    };
    readonly "hasSubmenu": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "description": "The item opens a submenu: a chevron after the text. Set by the SubmenuTrigger around the item.";
      readonly "args": {
        readonly "false": {
          readonly "hasSubmenu": false;
        };
        readonly "true": {
          readonly "hasSubmenu": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "hovered", "focused", "pressed", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "focused": "focus";
    readonly "pressed": "pressed";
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
      readonly "isSelected": readonly ["true"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "focused", "pressed"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "variant": readonly ["neutral"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/destructive/text/label";
    readonly "when": {
      readonly "variant": readonly ["destructive"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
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
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "variant": readonly ["neutral"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/destructive/text/label";
    readonly "when": {
      readonly "variant": readonly ["destructive"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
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
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "check";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
    };
  }, {
    readonly "part": "check";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "variant": readonly ["neutral"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
    };
  }, {
    readonly "part": "check";
    readonly "property": "color";
    readonly "token": "color/destructive/text/label";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "variant": readonly ["destructive"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
    };
  }, {
    readonly "part": "check";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "isSelected": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "submenu-icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
    readonly "when": {
      readonly "hasSubmenu": readonly ["true"];
    };
  }, {
    readonly "part": "submenu-icon";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "hasSubmenu": readonly ["true"];
      readonly "variant": readonly ["neutral"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
    };
  }, {
    readonly "part": "submenu-icon";
    readonly "property": "color";
    readonly "token": "color/destructive/text/label";
    readonly "when": {
      readonly "hasSubmenu": readonly ["true"];
      readonly "variant": readonly ["destructive"];
      readonly "state": readonly ["default", "hovered", "focused", "pressed"];
    };
  }, {
    readonly "part": "submenu-icon";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "hasSubmenu": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }];
  readonly "a11y": {
    readonly "role": "menuitem (actions), menuitemradio / menuitemcheckbox (selection) or option (MenuOption)";
    readonly "requires": readonly ["Text in every item, even with an icon (or textValue for custom content)"];
    readonly "keyboard": readonly ["Enter / Space", "Arrow keys move between items", "Arrow Right opens a submenu, Arrow Left closes it"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Start an action with a verb, and give every item in a menu an icon, or none.";
      readonly "example": readonly [{
        readonly "children": "Duplicate";
        readonly "showIcon": true;
        readonly "icon": "copy";
      }];
    }, {
      readonly "text": "Mark destructive actions with the destructive variant and put them last.";
      readonly "example": readonly [{
        readonly "children": "Delete";
        readonly "variant": "destructive";
        readonly "showIcon": true;
        readonly "icon": "delete";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use the destructive variant to draw attention to an item that isn’t destructive.";
      readonly "example": readonly [{
        readonly "children": "Share";
        readonly "variant": "destructive";
      }];
    }, {
      readonly "text": "Don’t write long sentences in an item; keep it to a few words.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Menu Item";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Menu Item";
  };
};
export default contract;
