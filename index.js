var plugin = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined")
      return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.tsx
  var src_exports = {};
  __export(src_exports, {
    default: () => src_default
  });
  var import_common = __vendetta.metro.common;
  var import_metro = __vendetta.metro;
  var import_patcher = __vendetta.patcher;
  var import_plugin = __vendetta.plugin;
  var import_toasts = __vendetta.ui.toasts;
  var import_assets = __vendetta.ui.assets;
  var import_components = __vendetta.ui.components;
  var { View, Text, Animated, Dimensions, Easing, StyleSheet } = import_common.ReactNative;
  var { FormSection, FormSwitchRow, FormDivider } = import_components.Forms;
  import_plugin.storage.snowEnabled ??= true;
  import_plugin.storage.treeInSettings ??= true;
  import_plugin.storage.heavySnowInSettings ??= true;
  var { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");
  var Snowflake = ({ index, isSettings }) => {
    const size = import_common.React.useMemo(() => 4 + index % 5 * 2.2, [index]);
    const startX = import_common.React.useMemo(() => Math.random() * SCREEN_W, []);
    const duration = import_common.React.useMemo(
      () => (isSettings ? 4500 : 7e3) + index % 7 * 900,
      [index, isSettings]
    );
    const delay = import_common.React.useMemo(() => index * 350 % 5e3, [index]);
    const fallAnim = import_common.React.useRef(new Animated.Value(-20)).current;
    const swayAnim = import_common.React.useRef(new Animated.Value(0)).current;
    import_common.React.useEffect(() => {
      const fallLoop = Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(fallAnim, {
            toValue: SCREEN_H + 30,
            duration,
            easing: Easing.linear,
            useNativeDriver: true
          }),
          Animated.timing(fallAnim, {
            toValue: -20,
            duration: 0,
            useNativeDriver: true
          })
        ])
      );
      const swayLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(swayAnim, {
            toValue: 18,
            duration: 1800 + index % 4 * 300,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true
          }),
          Animated.timing(swayAnim, {
            toValue: -18,
            duration: 1800 + index % 4 * 300,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true
          })
        ])
      );
      fallLoop.start();
      swayLoop.start();
      return () => {
        fallLoop.stop();
        swayLoop.stop();
      };
    }, [duration]);
    return /* @__PURE__ */ import_common.React.createElement(
      Animated.View,
      {
        style: {
          position: "absolute",
          left: startX,
          top: 0,
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: "#FFFFFF",
          opacity: 0.45 + index % 5 * 0.12,
          shadowColor: "#A5F3FC",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.9,
          shadowRadius: 4,
          transform: [{ translateY: fallAnim }, { translateX: swayAnim }]
        }
      }
    );
  };
  var ChristmasTree = () => {
    const glowAnim = import_common.React.useRef(new Animated.Value(0.4)).current;
    const floatAnim = import_common.React.useRef(new Animated.Value(0)).current;
    import_common.React.useEffect(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true
          }),
          Animated.timing(glowAnim, {
            toValue: 0.35,
            duration: 1100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true
          })
        ])
      ).start();
      Animated.loop(
        Animated.sequence([
          Animated.timing(floatAnim, {
            toValue: -6,
            duration: 2200,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true
          }),
          Animated.timing(floatAnim, {
            toValue: 0,
            duration: 2200,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true
          })
        ])
      ).start();
    }, []);
    return /* @__PURE__ */ import_common.React.createElement(
      Animated.View,
      {
        pointerEvents: "none",
        style: {
          position: "absolute",
          right: 14,
          bottom: 28,
          alignItems: "center",
          opacity: 0.28,
          transform: [{ translateY: floatAnim }]
        }
      },
      /* @__PURE__ */ import_common.React.createElement(
        Animated.Text,
        {
          style: {
            fontSize: 34,
            opacity: glowAnim,
            textShadowColor: "#FDE047",
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 16,
            marginBottom: -10
          }
        },
        "\u2B50"
      ),
      /* @__PURE__ */ import_common.React.createElement(View, { style: styles.treeTier1 }),
      /* @__PURE__ */ import_common.React.createElement(View, { style: styles.treeTier2 }),
      /* @__PURE__ */ import_common.React.createElement(View, { style: styles.treeTier3 }),
      /* @__PURE__ */ import_common.React.createElement(View, { style: styles.treeTrunk }),
      /* @__PURE__ */ import_common.React.createElement(Animated.View, { style: [styles.lightsRow, { opacity: glowAnim }] }, /* @__PURE__ */ import_common.React.createElement(View, { style: [styles.ornament, { backgroundColor: "#EF4444", top: -95, left: -12 }] }), /* @__PURE__ */ import_common.React.createElement(View, { style: [styles.ornament, { backgroundColor: "#38BDF8", top: -82, left: 14 }] }), /* @__PURE__ */ import_common.React.createElement(View, { style: [styles.ornament, { backgroundColor: "#FACC15", top: -60, left: -24 }] }), /* @__PURE__ */ import_common.React.createElement(View, { style: [styles.ornament, { backgroundColor: "#A855F7", top: -55, left: 22 }] }), /* @__PURE__ */ import_common.React.createElement(View, { style: [styles.ornament, { backgroundColor: "#22C55E", top: -32, left: -34 }] }), /* @__PURE__ */ import_common.React.createElement(View, { style: [styles.ornament, { backgroundColor: "#F43F5E", top: -28, left: 30 }] }))
    );
  };
  var WinterOverlay = ({ inSettings }) => {
    if (!import_plugin.storage.snowEnabled && !(inSettings && import_plugin.storage.treeInSettings))
      return null;
    const flakeCount = inSettings && import_plugin.storage.heavySnowInSettings ? 36 : 18;
    const flakes = import_common.React.useMemo(
      () => Array.from({ length: flakeCount }, (_, i) => i),
      [flakeCount]
    );
    return /* @__PURE__ */ import_common.React.createElement(
      View,
      {
        pointerEvents: "none",
        style: [
          StyleSheet.absoluteFill,
          inSettings && { backgroundColor: "rgba(14, 116, 144, 0.08)" }
        ]
      },
      inSettings && import_plugin.storage.treeInSettings && /* @__PURE__ */ import_common.React.createElement(ChristmasTree, null),
      import_plugin.storage.snowEnabled && flakes.map((i) => /* @__PURE__ */ import_common.React.createElement(Snowflake, { key: i, index: i, isSettings: inSettings }))
    );
  };
  var SettingsPage = () => {
    const [, forceUpdate] = import_common.React.useReducer((x) => x + 1, 0);
    return /* @__PURE__ */ import_common.React.createElement(import_common.ReactNative.ScrollView, { style: { flex: 1 } }, /* @__PURE__ */ import_common.React.createElement(FormSection, { title: "\u2744\uFE0F \u0531\u0574\u0561\u0576\u0578\u0580\u0575\u0561 \u053F\u0561\u0580\u0563\u0561\u057E\u0578\u0580\u0578\u0582\u0574\u0576\u0565\u0580" }, /* @__PURE__ */ import_common.React.createElement(
      FormSwitchRow,
      {
        label: "\u0541\u0575\u0561\u0576 \u0561\u0576\u056B\u0574\u0561\u0581\u056B\u0561 (Snowfall)",
        subLabel: "\u054D\u0561\u0570\u0578\u0582\u0576 \u0571\u0575\u0561\u0576 \u057F\u0565\u0572\u0578\u0582\u0574 \u0561\u0574\u0562\u0578\u0572\u057B Discord-\u056B \u057E\u0580\u0561\u0575\u0578\u057E",
        value: import_plugin.storage.snowEnabled,
        onValueChange: (v) => {
          import_plugin.storage.snowEnabled = v;
          forceUpdate();
        }
      }
    ), /* @__PURE__ */ import_common.React.createElement(FormDivider, null), /* @__PURE__ */ import_common.React.createElement(
      FormSwitchRow,
      {
        label: "\u054F\u0578\u0576\u0561\u056E\u0561\u057C \u0546\u0561\u057D\u057F\u0580\u0578\u0575\u056F\u0565\u0584\u056B \u0586\u0578\u0576\u0578\u0582\u0574",
        subLabel: "\u0531\u057E\u0565\u056C\u0561\u0581\u0576\u0578\u0582\u0574 \u0567 \u056C\u0578\u0582\u057D\u0561\u057E\u0578\u0580\u057E\u0578\u0572 \u057F\u0578\u0576\u0561\u056E\u0561\u057C Settings \u0574\u057F\u0576\u0565\u056C\u056B\u057D",
        value: import_plugin.storage.treeInSettings,
        onValueChange: (v) => {
          import_plugin.storage.treeInSettings = v;
          forceUpdate();
        }
      }
    ), /* @__PURE__ */ import_common.React.createElement(FormDivider, null), /* @__PURE__ */ import_common.React.createElement(
      FormSwitchRow,
      {
        label: "\u0548\u0582\u056A\u0565\u0572 \u0571\u0575\u0578\u0582\u0576 \u0546\u0561\u057D\u057F\u0580\u0578\u0575\u056F\u0565\u0584\u0578\u0582\u0574",
        subLabel: "\u0535\u0580\u0562 \u0574\u057F\u0576\u0578\u0582\u0574 \u0565\u057D Settings, \u0571\u0575\u0578\u0582\u0576\u0576 \u0561\u057E\u0565\u056C\u056B \u0577\u0561\u057F\u0561\u0576\u0578\u0582\u0574 \u0567",
        value: import_plugin.storage.heavySnowInSettings,
        onValueChange: (v) => {
          import_plugin.storage.heavySnowInSettings = v;
          forceUpdate();
        }
      }
    )));
  };
  var styles = StyleSheet.create({
    treeTier1: {
      width: 0,
      height: 0,
      borderLeftWidth: 32,
      borderRightWidth: 32,
      borderBottomWidth: 46,
      borderLeftColor: "transparent",
      borderRightColor: "transparent",
      borderBottomColor: "#15803D"
    },
    treeTier2: {
      width: 0,
      height: 0,
      marginTop: -16,
      borderLeftWidth: 48,
      borderRightWidth: 48,
      borderBottomWidth: 58,
      borderLeftColor: "transparent",
      borderRightColor: "transparent",
      borderBottomColor: "#166534"
    },
    treeTier3: {
      width: 0,
      height: 0,
      marginTop: -20,
      borderLeftWidth: 64,
      borderRightWidth: 64,
      borderBottomWidth: 70,
      borderLeftColor: "transparent",
      borderRightColor: "transparent",
      borderBottomColor: "#14532D"
    },
    treeTrunk: {
      width: 22,
      height: 24,
      backgroundColor: "#78350F",
      borderBottomLeftRadius: 4,
      borderBottomRightRadius: 4
    },
    lightsRow: {
      position: "relative",
      alignItems: "center"
    },
    ornament: {
      position: "absolute",
      width: 9,
      height: 9,
      borderRadius: 5
    }
  });
  var patches = [];
  var src_default = {
    onLoad: () => {
      const AppView = (0, import_metro.findByName)("App", false) || (0, import_metro.findByProps)("NavigationContainer");
      if (AppView?.default) {
        patches.push(
          (0, import_patcher.after)("default", AppView, (_, res) => /* @__PURE__ */ import_common.React.createElement(import_common.React.Fragment, null, res, /* @__PURE__ */ import_common.React.createElement(WinterOverlay, { inSettings: false })))
        );
      }
      const SettingsOverview = (0, import_metro.findByName)("SettingsOverviewScreen", false) || (0, import_metro.findByName)("UserSettingsOverview", false);
      if (SettingsOverview?.default) {
        patches.push(
          (0, import_patcher.after)("default", SettingsOverview, (_, res) => /* @__PURE__ */ import_common.React.createElement(View, { style: { flex: 1 } }, res, /* @__PURE__ */ import_common.React.createElement(WinterOverlay, { inSettings: true })))
        );
      }
      (0, import_toasts.showToast)("\u{1F384} \u0547\u0576\u0578\u0580\u0570\u0561\u057E\u0578\u0580 \u0531\u0574\u0561\u0576\u0578\u0580! \u054A\u056C\u0561\u0563\u056B\u0576\u0568 \u0574\u056B\u0561\u0581\u0561\u057E", (0, import_assets.getAssetIDByName)("ic_sparkles"));
    },
    onUnload: () => {
      patches.forEach((unpatch) => unpatch());
      patches = [];
      (0, import_toasts.showToast)("\u2744\uFE0F \u0531\u0574\u0561\u0576\u0578\u0580\u0575\u0561 \u057A\u056C\u0561\u0563\u056B\u0576\u0576 \u0561\u0576\u057B\u0561\u057F\u057E\u0565\u0581");
    },
    settings: SettingsPage
  };
  return __toCommonJS(src_exports);
})();

plugin.default;