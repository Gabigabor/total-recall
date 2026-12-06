// Generated from Toast.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Toast";
  readonly "status": "beta";
  readonly "description": "A short message that floats over the page after something happened (Saved, Message sent), with an optional action such as Undo. It closes by itself after a few seconds, or with its close button. Toasts stack in the toast region at the bottom of the screen. It is an Alert turned inside out (the alert’s content colour is its background) and always uses the Light mode colours, so it stands out on any page.";
  readonly "category": "feedback";
  readonly "anatomy": readonly ["region", "container", "icon", "title", "description", "action", "close"];
  readonly "icons": {
    readonly "icon": readonly ["info", "success", "warning", "error"];
  };
  readonly "props": {
    readonly "variant": {
      readonly "values": readonly ["neutral", "info", "success", "warning", "error"];
      readonly "default": "neutral";
      readonly "figma": "Variant";
      readonly "description": "Neutral for plain confirmations (Saved); Info, Success, Warning and Error when the toast reports a status, with a matching icon.";
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "region";
    readonly "property": "inset";
    readonly "token": "size/padding";
  }, {
    readonly "part": "region";
    readonly "property": "gap";
    readonly "token": "size/gap";
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/{variant}/inverse/background";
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
    readonly "part": "container";
    readonly "property": "width";
    readonly "token": "size/message-width";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/{variant}/inverse/content";
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/icon-size";
  }, {
    readonly "part": "title";
    readonly "property": "color";
    readonly "token": "color/{variant}/inverse/content";
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Small";
  }, {
    readonly "part": "description";
    readonly "property": "color";
    readonly "token": "color/{variant}/inverse/content";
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
    readonly "role": "alertdialog in a region landmark (React Aria’s toast region), announced when it appears";
    readonly "requires": readonly ["A short title", "An action that is also reachable elsewhere: a toast can close before it is used"];
    readonly "keyboard": readonly ["F6 moves focus to the toast region", "Tab: the action, then the close button", "Escape closes the focused toast"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Confirm something that just happened in a few words, and offer Undo where it makes sense.";
      readonly "example": readonly [{
        readonly "variant": "neutral";
        readonly "title": "Message archived";
      }];
    }, {
      readonly "text": "Use the status variants only when the toast reports a status.";
      readonly "example": readonly [{
        readonly "variant": "success";
        readonly "title": "Payment received";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t put an error that needs fixing in a toast, which disappears; use an alert next to the problem.";
      readonly "example": readonly [{
        readonly "variant": "error";
        readonly "title": "The email address is invalid";
      }];
    }, {
      readonly "text": "Don’t show several toasts for one action; combine them into one.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Toast";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Feedback/Toast";
  };
  readonly "components": {
    readonly "action": {
      readonly "component": "Button";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "inverse";
        readonly "size": "small";
      };
    };
    readonly "close": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "inverse";
        readonly "size": "small";
        readonly "icon": "close";
      };
    };
  };
};
export default contract;
