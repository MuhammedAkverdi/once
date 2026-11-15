import { NativeTabs } from 'expo-router/native-tabs';

import { theme } from '@/constants/theme';

/**
 * Alt menü — iki sekme: Anım ve Stüdyo.
 * İkonlar şimdilik şablonun yer tutucu görselleri; tasarım kesinleşince değiştirilecek.
 */
export default function TabsLayout() {
  return (
    <NativeTabs
      backgroundColor={theme.surface}
      indicatorColor={theme.surface2}
      tintColor={theme.accent}
      labelStyle={{ color: theme.text3, selected: { color: theme.accent } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Anım</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="studio">
        <NativeTabs.Trigger.Label>Stüdyo</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}