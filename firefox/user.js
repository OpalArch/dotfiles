// UI

user_pref("browser.uiCustomization.state", {
  placements: {
    "widget-overflow-fixed-list": [],
    "unified-extensions-area": [
      "_testpilot-containers-browser-action",
      "ublock0_raymondhill_net-browser-action",
      "_446900e4-71c2-419f-a6a7-df9c091e268b_-browser-action",
    ],
    "nav-bar": [
      "back-button",
      "forward-button",
      "stop-reload-button",
      "customizableui-special-spring1",
      "vertical-spacer",
      "urlbar-container",
      "customizableui-special-spring2",
      "downloads-button",
      "reset-pbm-toolbar-button",
      "unified-extensions-button",
      "smartwindow-group-tabs-button",
      "ai-window-toggle",
    ],
    "toolbar-menubar": ["menubar-items"],
    TabsToolbar: [],
    "vertical-tabs": ["tabbrowser-tabs"],
    PersonalToolbar: ["personal-bookmarks"],
  },
  seen: [
    "reset-pbm-toolbar-button",
    "smartwindow-group-tabs-button",
    "ai-window-toggle",
    "developer-button",
    "screenshot-button",
    "ipprotection-button",
    "ublock0_raymondhill_net-browser-action",
    "_446900e4-71c2-419f-a6a7-df9c091e268b_-browser-action",
    "_testpilot-containers-browser-action",
  ],
  dirtyAreaCache: [
    "nav-bar",
    "TabsToolbar",
    "vertical-tabs",
    "PersonalToolbar",
    "toolbar-menubar",
    "unified-extensions-area",
  ],
  currentVersion: 28,
  newElementCount: 3,
});

// about:configs
user_pref("privacy.resistFingerprinting", true);
user_pref("browser.tabs.insertAfterCurrent", true);

// settings
user_pref("browser.translations.enable", false);
user_pref("browser.startup.page", 3);

user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.addons", false);
user_pref("browser.newtabpage.activity-stream.asrouter.userprefs.cfr.features", false);
user_pref("browser.newtabpage.activity-stream.feeds.topsites", false);
user_pref("browser.newtabpage.activity-stream.hideLogo", true);
user_pref("browser.newtabpage.activity-stream.newtabWallpapers.user.enabled", true);
user_pref("browser.newtabpage.activity-stream.newtabWallpapers.wallpaper", "firefox-desert-dark");
user_pref("browser.newtabpage.activity-stream.showSearch", false);
user_pref("browser.newtabpage.activity-stream.widgets.enabled", false);

user_pref("browser.aboutConfig.showWarning", false);
user_pref("browser.aboutwelcome.didSeeFinalScreen", true);
user_pref("browser.ai.control.default", "blocked");
user_pref("browser.bookmarks.addedImportButton", false);
user_pref("browser.bookmarks.restore_default_bookmarks", false);
user_pref("browser.ctrlTab.sortByRecentlyUsed", true);

user_pref("browser.urlbar.showSearchTerms.enabled", false);
user_pref("browser.urlbar.suggest.engines", false);
user_pref("browser.urlbar.suggest.quickactions", false);
user_pref("browser.urlbar.suggest.recentsearches", false);
user_pref("browser.urlbar.suggest.topsites", false);
user_pref("browser.ipProtection.added", true);
user_pref("browser.tabs.firefox-view.importHistory.dismissed", true);

user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.usage.uploadEnabled", false);

user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.verticalTabs.dragToPinPromo.dismissed", true);
