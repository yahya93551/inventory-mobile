import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as WebBrowser from 'expo-web-browser';

import { Spacing, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const legalLinks = [
  { label: 'Privacy Policy', url: 'https://myinventoryuse.com/legal/privacy' },
  { label: 'Terms of Service', url: 'https://myinventoryuse.com/legal/terms' },
] as const;

export function LegalLinks() {
  const theme = useTheme();
  const [linkError, setLinkError] = useState<string | null>(null);

  const openLegalPage = async (label: string, url: string) => {
    setLinkError(null);
    try {
      await WebBrowser.openBrowserAsync(url);
    } catch (error) {
      setLinkError(
        error instanceof Error
          ? `Could not open the ${label}. ${error.message}`
          : `Could not open the ${label}. Check your connection and try again.`,
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>Legal</Text>
      <View style={styles.links}>
        {legalLinks.map(({ label, url }) => (
          <Pressable
            key={label}
            accessibilityRole="link"
            accessibilityLabel={label}
            accessibilityHint="Opens this page in your browser"
            onPress={() => void openLegalPage(label, url)}
            style={({ pressed }) => [styles.link, pressed && styles.pressed]}
          >
            <Text style={[styles.linkText, { color: theme.primaryForeground }]}>{label}</Text>
          </Pressable>
        ))}
      </View>
      {linkError ? (
        <Text accessibilityRole="alert" style={[styles.error, { color: theme.danger }]}>
          {linkError}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.xs },
  title: { ...Typography.label },
  links: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  link: { minHeight: 44, justifyContent: 'center', paddingHorizontal: Spacing.sm },
  linkText: { ...Typography.label, textDecorationLine: 'underline' },
  error: { ...Typography.caption },
  pressed: { opacity: 0.72 },
});
