import { useColorScheme } from "@/hooks/use-color-scheme";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet } from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const colorScheme = useColorScheme();

  const toggleLanguage = () => {
    const newLanguage = i18n.language === "vi" ? "en" : "vi";
    i18n.changeLanguage(newLanguage);
  };

  const currentFlag = i18n.language === "vi" ? "🇻🇳" : "🇬🇧";
  const currentLangName = t("currentLanguage");

  return (
    <Pressable
      onPress={toggleLanguage}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colorScheme === "dark" ? "#1a1a1a" : "#f0f0f0",
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <ThemedView style={styles.content}>
        <ThemedText style={styles.flag}>{currentFlag}</ThemedText>
        <ThemedText style={styles.text}>{currentLangName}</ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "transparent",
  },
  flag: {
    fontSize: 24,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});
