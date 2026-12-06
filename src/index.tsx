import { React, ReactNative as RN } from "@vendetta/metro/common";
import { findByName, findByProps } from "@vendetta/metro";
import { after } from "@vendetta/patcher";
import { storage } from "@vendetta/plugin";
import { showToast } from "@vendetta/ui/toasts";
import { getAssetIDByName } from "@vendetta/ui/assets";
import { Forms } from "@vendetta/ui/components";

const { View, Text, Animated, Dimensions, Easing, StyleSheet } = RN;
const { FormSection, FormSwitchRow, FormDivider } = Forms;

// Սկզբնական կարգավորումներ
storage.snowEnabled ??= true;
storage.treeInSettings ??= true;
storage.heavySnowInSettings ??= true;

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");

// 1. Ձյան փաթիլի անիմացիոն կոմպոնենտ
const Snowflake = ({ index, isSettings }: { index: number; isSettings: boolean }) => {
  const size = React.useMemo(() => 4 + (index % 5) * 2.2, [index]);
  const startX = React.useMemo(() => Math.random() * SCREEN_W, []);
  const duration = React.useMemo(
    () => (isSettings ? 4500 : 7000) + (index % 7) * 900,
    [index, isSettings]
  );
  const delay = React.useMemo(() => (index * 350) % 5000, [index]);

  const fallAnim = React.useRef(new Animated.Value(-20)).current;
  const swayAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const fallLoop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(fallAnim, {
          toValue: SCREEN_H + 30,
          duration,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(fallAnim, {
          toValue: -20,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    const swayLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(swayAnim, {
          toValue: 18,
          duration: 1800 + (index % 4) * 300,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(swayAnim, {
          toValue: -18,
          duration: 1800 + (index % 4) * 300,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    fallLoop.start();
    swayLoop.start();

    return () => {
      fallLoop.stop();
      swayLoop.stop();
    };
  }, [duration]);

  return (
    <Animated.View
      style={{
        position: "absolute",
        left: startX,
        top: 0,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: "#FFFFFF",
        opacity: 0.45 + (index % 5) * 0.12,
        shadowColor: "#A5F3FC",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.9,
        shadowRadius: 4,
        transform: [{ translateY: fallAnim }, { translateX: swayAnim }],
      }}
    />
  );
};

// 2. Անիմացված Տոնածառ Settings-ի ֆոնի համար
const ChristmasTree = () => {
  const glowAnim = React.useRef(new Animated.Value(0.4)).current;
  const floatAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.35,
          duration: 1100,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -6,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: "absolute",
        right: 14,
        bottom: 28,
        alignItems: "center",
        opacity: 0.28,
        transform: [{ translateY: floatAnim }],
      }}
    >
      {/* Փայլող աստղ */}
      <Animated.Text
        style={{
          fontSize: 34,
          opacity: glowAnim,
          textShadowColor: "#FDE047",
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: 16,
          marginBottom: -10,
        }}
      >
        ⭐
      </Animated.Text>

      {/* Տոնածառի հարկերը */}
      <View style={styles.treeTier1} />
      <View style={styles.treeTier2} />
      <View style={styles.treeTier3} />

      {/* Բունը */}
      <View style={styles.treeTrunk} />

      {/* Լույսերի շերտ */}
      <Animated.View style={[styles.lightsRow, { opacity: glowAnim }]}>
        <View style={[styles.ornament, { backgroundColor: "#EF4444", top: -95, left: -12 }]} />
        <View style={[styles.ornament, { backgroundColor: "#38BDF8", top: -82, left: 14 }]} />
        <View style={[styles.ornament, { backgroundColor: "#FACC15", top: -60, left: -24 }]} />
        <View style={[styles.ornament, { backgroundColor: "#A855F7", top: -55, left: 22 }]} />
        <View style={[styles.ornament, { backgroundColor: "#22C55E", top: -32, left: -34 }]} />
        <View style={[styles.ornament, { backgroundColor: "#F43F5E", top: -28, left: 30 }]} />
      </Animated.View>
    </Animated.View>
  );
};

// 3. Գլխավոր Overlay շերտը (Ձյուն + Տոնածառ)
const WinterOverlay = ({ inSettings }: { inSettings: boolean }) => {
  if (!storage.snowEnabled && !(inSettings && storage.treeInSettings)) return null;

  const flakeCount = inSettings && storage.heavySnowInSettings ? 36 : 18;
  const flakes = React.useMemo(
    () => Array.from({ length: flakeCount }, (_, i) => i),
    [flakeCount]
  );

  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        inSettings && { backgroundColor: "rgba(14, 116, 144, 0.08)" },
      ]}
    >
      {inSettings && storage.treeInSettings && <ChristmasTree />}
      {storage.snowEnabled &&
        flakes.map((i) => <Snowflake key={i} index={i} isSettings={inSettings} />)}
    </View>
  );
};

// 4. Պլագինի Settings էջը Discord-ի ներսում
const SettingsPage = () => {
  const [, forceUpdate] = React.useReducer((x) => x + 1, 0);

  return (
    <RN.ScrollView style={{ flex: 1 }}>
      <FormSection title="❄️ Ամանորյա Կարգավորումներ">
        <FormSwitchRow
          label="Ձյան անիմացիա (Snowfall)"
          subLabel="Սահուն ձյան տեղում ամբողջ Discord-ի վրայով"
          value={storage.snowEnabled}
          onValueChange={(v: boolean) => {
            storage.snowEnabled = v;
            forceUpdate();
          }}
        />
        <FormDivider />
        <FormSwitchRow
          label="Տոնածառ Նաստրոյկեքի ֆոնում"
          subLabel="Ավելացնում է լուսավորվող տոնածառ Settings մտնելիս"
          value={storage.treeInSettings}
          onValueChange={(v: boolean) => {
            storage.treeInSettings = v;
            forceUpdate();
          }}
        />
        <FormDivider />
        <FormSwitchRow
          label="Ուժեղ ձյուն Նաստրոյկեքում"
          subLabel="Երբ մտնում ես Settings, ձյունն ավելի շատանում է"
          value={storage.heavySnowInSettings}
          onValueChange={(v: boolean) => {
            storage.heavySnowInSettings = v;
            forceUpdate();
          }}
        />
      </FormSection>
    </RN.ScrollView>
  );
};

const styles = StyleSheet.create({
  treeTier1: {
    width: 0,
    height: 0,
    borderLeftWidth: 32,
    borderRightWidth: 32,
    borderBottomWidth: 46,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "#15803D",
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
    borderBottomColor: "#166534",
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
    borderBottomColor: "#14532D",
  },
  treeTrunk: {
    width: 22,
    height: 24,
    backgroundColor: "#78350F",
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  lightsRow: {
    position: "relative",
    alignItems: "center",
  },
  ornament: {
    position: "absolute",
    width: 9,
    height: 9,
    borderRadius: 5,
  },
});

let patches: (() => void)[] = [];

export default {
  onLoad: () => {
    // 1. Միացնում ենք ձյունը հիմնական էկրանին
    const AppView = findByName("App", false) || findByProps("NavigationContainer");
    if (AppView?.default) {
      patches.push(
        after("default", AppView, (_, res) => (
          <>
            {res}
            <WinterOverlay inSettings={false} />
          </>
        ))
      );
    }

    // 2. Հատուկ տոնածառ + ուժեղ ձյուն, երբ բացվում է Settings-ը
    const SettingsOverview =
      findByName("SettingsOverviewScreen", false) ||
      findByName("UserSettingsOverview", false);

    if (SettingsOverview?.default) {
      patches.push(
        after("default", SettingsOverview, (_, res) => (
          <View style={{ flex: 1 }}>
            {res}
            <WinterOverlay inSettings={true} />
          </View>
        ))
      );
    }

    showToast("🎄 Շնորհավոր Ամանոր! Պլագինը միացավ", getAssetIDByName("ic_sparkles"));
  },

  onUnload: () => {
    patches.forEach((unpatch) => unpatch());
    patches = [];
    showToast("❄️ Ամանորյա պլագինն անջատվեց");
  },

  settings: SettingsPage,
};