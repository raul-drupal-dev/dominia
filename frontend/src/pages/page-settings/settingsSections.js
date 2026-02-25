import { lazy } from "react";

const GeneralSettingsPage = lazy(() => import("./GeneralSettingsPage"));
const AiParametersSettingsPage = lazy(() => import("./AiParametersSettingsPage"));
const ProfileSettingsPage = lazy(() => import("./ProfileSettingsPage"));
const SecuritySettingsPage = lazy(() => import("./SecuritySettingsPage"));

export const defaultSettingsSections = [
  {
    id: "general",
    path: "general",
    label: "General",
    icon: "tune",
    Component: GeneralSettingsPage,
  },
  {
    id: "ai-parameters",
    path: "ai",
    label: "AI Parameters",
    icon: "memory",
    Component: AiParametersSettingsPage,
  },
  {
    id: "profile",
    path: "profile",
    label: "Profile",
    icon: "person",
    Component: ProfileSettingsPage,
  },
  {
    id: "security",
    path: "security",
    label: "Security",
    icon: "security",
    Component: SecuritySettingsPage,
  },
];

export function resolveSettingsSections(customSections = []) {
  if (!Array.isArray(customSections) || customSections.length === 0) {
    return defaultSettingsSections;
  }

  const merged = [...defaultSettingsSections];

  customSections.forEach((entry) => {
    const currentIndex = merged.findIndex((item) => item.id === entry.id);
    if (currentIndex >= 0) {
      merged[currentIndex] = { ...merged[currentIndex], ...entry };
      return;
    }
    merged.push(entry);
  });

  return merged;
}
