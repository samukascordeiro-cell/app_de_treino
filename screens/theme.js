import { StyleSheet } from "react-native";
import { colors } from "../colors";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 48,
  },
  section: {
    marginBottom: 18,
  },
  kicker: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "900",
    lineHeight: 32,
  },
  subtitle: {
    color: colors.subtitle,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "900",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
    flexShrink: 1,
    paddingRight: 10,
  },
  cardText: {
    color: colors.subtitle,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },

  statRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 16,
    marginRight: 12,
  },
  statLast: {
    marginRight: 0,
  },
  bigNumber: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
  },
  statLabel: {
    color: colors.subtitle,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 4,
  },

  badge: {
    backgroundColor: "rgba(36,123,255,0.18)",
    borderWidth: 1,
    borderColor: "rgba(36,123,255,0.35)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    color: "#9CC4FF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.3,
  },

  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: "center",
    marginTop: 16,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  secondaryButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: "center",
    marginTop: 10,
  },
  secondaryButtonText: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: "800",
  },
  ghostButton: {
    alignItems: "center",
    paddingVertical: 14,
    marginTop: 4,
  },
  ghostButtonText: {
    color: colors.subtitle,
    fontSize: 14,
    fontWeight: "700",
  },
  buttonDisabled: {
    opacity: 0.35,
  },

  progressCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
  },
  progressTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800",
  },
  progressPercent: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: "900",
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.track,
    overflow: "hidden",
    marginTop: 12,
  },
  progressFill: {
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.accent,
  },
  progressCaption: {
    color: colors.subtitle,
    fontSize: 13,
    marginTop: 10,
    fontWeight: "600",
  },

  step: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  stepDone: {
    borderColor: colors.accent,
    backgroundColor: "rgba(53,214,197,0.10)",
  },
  stepEmoji: {
    fontSize: 22,
    marginRight: 14,
  },
  stepBody: {
    flex: 1,
  },
  stepTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "800",
  },
  stepDesc: {
    color: colors.subtitle,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  stepMeta: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 6,
  },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  checkDone: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  checkMark: {
    color: colors.background,
    fontSize: 15,
    fontWeight: "900",
  },

  banner: {
    backgroundColor: "rgba(53,214,197,0.14)",
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  errorBanner: {
    backgroundColor: "rgba(255,91,110,0.12)",
    borderColor: colors.danger,
  },
  bannerText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
  },

  listItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  listBody: {
    flex: 1,
    paddingRight: 12,
  },
  listDate: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800",
  },
  listMeta: {
    color: colors.subtitle,
    fontSize: 13,
    marginTop: 4,
  },

  empty: {
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 6,
  },
  emptyEmoji: {
    fontSize: 42,
    marginBottom: 12,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center",
  },
  emptyText: {
    color: colors.subtitle,
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 8,
  },
  loadingText: {
    color: colors.subtitle,
    fontSize: 14,
    textAlign: "center",
    paddingVertical: 24,
  },

  footerInfo: {
    color: colors.subtitle,
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 8,
  },
});
