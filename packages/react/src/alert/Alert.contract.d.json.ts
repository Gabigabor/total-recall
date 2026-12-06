// Generated from Alert.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Alert";
  readonly "status": "beta";
  readonly "description": "A message on the page about something that needs attention: a status icon, a title, an optional description, an optional action and an optional close button. It stays until it is closed or the situation changes.";
  readonly "category": "feedback";
  readonly "anatomy": readonly ["container", "icon", "title", "description", "action", "close"];
  readonly "components": {
    readonly "action": {
      readonly "component": "Button";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "size": "small";
      };
    };
    readonly "close": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "size": "small";
        readonly "icon": "close";
      };
    };
  };
  readonly "icons": {
    readonly "icon": readonly ["info", "success", "warning", "error"];
  };
  readonly "props": {
    readonly "variant": {
      readonly "values": readonly ["neutral", "info", "success", "warning", "error"];
      readonly "default": "info";
      readonly "figma": "Variant";
      readonly "description": "What kind of message it is, with a matching icon: Neutral and Info (information), Success (it worked), Warning (check before going on), Error (it didn’t work; say how to fix it).";
    };
    readonly "dismissable": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Dismissable";
      readonly "description": "Shows a close button that hides the alert (onDismiss).";
      readonly "args": {
        readonly "false": {
          readonly "isDismissable": false;
        };
        readonly "true": {
          readonly "isDismissable": true;
        };
      };
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/{variant}/subtle/background";
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/{variant}/subtle/border";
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
    readonly "token": "size/padding";
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/gap";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/{variant}/subtle/content";
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/icon-size";
  }, {
    readonly "part": "title";
    readonly "property": "color";
    readonly "token": "color/{variant}/subtle/content";
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Small";
  }, {
    readonly "part": "description";
    readonly "property": "color";
    readonly "token": "color/{variant}/subtle/content";
  }, {
    readonly "part": "description";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
  }, {
    readonly "part": "description";
    readonly "property": "gap";
    readonly "token": "size/stack-gap";
  }];
  readonly "a11y": {
    readonly "role": "none by default; role=\"alert\" (or \"status\") when it appears after the page loaded, so it is announced";
    readonly "requires": readonly ["A title that says what happened", "The close button’s label (closeLabel)"];
    readonly "keyboard": readonly ["Tab reaches the action and the close button"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Say what happened in the title and what to do next in the description or the action.";
      readonly "example": readonly [{
        readonly "variant": "error";
        readonly "title": "Payment failed";
        readonly "children": "Your card was declined. Try another card or contact your bank.";
      }];
    }, {
      readonly "text": "Match the variant to the message: success for done, warning for check first.";
      readonly "example": readonly [{
        readonly "variant": "success";
        readonly "title": "Changes saved";
      }, {
        readonly "variant": "warning";
        readonly "title": "Your trial ends in 3 days";
        readonly "children": "Add a payment method to keep your projects.";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use an error alert for a message that isn’t a problem.";
      readonly "example": readonly [{
        readonly "variant": "error";
        readonly "title": "New features are available";
      }];
    }, {
      readonly "text": "Don’t stack several alerts; combine them or show the most important one.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Alert";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Feedback/Alert";
  };
};
export default contract;
