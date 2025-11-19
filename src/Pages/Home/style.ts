import { StyleSheet, Platform } from "react-native";

export default StyleSheet.create({
  safe: { 
    flex: 1,
    backgroundColor: "#0f1013",
  },

  container: { 
    flex: 1,
    flexDirection: "row",
  },

  sidebar: {
    width: 77,
    backgroundColor: "#0b0b0d",
    paddingTop: 70,
    alignItems: "center",
    borderRightWidth: 1,
    borderRightColor: "#121214",
  },

  sidebarButton: { marginBottom: 12 },

  serverList: {
    alignItems: "center",
    paddingTop: 8,
  },

  serverIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#151516",
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  serverText: { color: "#a1acb6", fontWeight: "700" },

  plusButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#2b2b2b",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  plusText: { color: "#22df80", fontSize: 20 },

  main: {
    flex: 1,
    backgroundColor: "#0f1113",
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === "android" ? 12 : 8,
    paddingBottom: 12,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  searchInput: {
    flex: 1,
    height: 40,
    backgroundColor: "#1b1c1f",
    borderRadius: 100,
    paddingHorizontal: 12,
    color: "#fff",
  },

  addFriend: {
    marginLeft: 10,
    backgroundColor: "#2a2b2e",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },

  addFriendText: {
    color: "#cfcfcf",
    fontWeight: "600",
  },

  list: { paddingHorizontal: 16 },

  topCard: {
    backgroundColor: "#17181b",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  topCardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  topCardTitle: {
    color: "#fff",
    fontWeight: "700",
  },

  chatRow: {
    flexDirection: "row",
    paddingVertical: 12,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#141416",
  },

  avatar: {
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "#fff",
    fontWeight: "700",
  },

  chatContent: {
    flex: 1,
    marginLeft: 12,
  },

  chatTitle: {
    color: "#fff",
    fontWeight: "700",
  },

  chatSubtitle: {
    color: "#bdbdbd",
    marginTop: 3,
  },

  fab: {
    position: "absolute",
    right: 24,
    bottom: 84,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#5865f2",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
  },

  fabPlus: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
  },

  bottomTab: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: "#0b0b0d",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#121214",
  },

  tabItem: {
    flex: 1,
    alignItems: "center",
  },

  tabText: {
    color: "#9aa0a6",
    fontSize: 14,
  },

  activeTab: {
    color: "#fff",
    fontWeight: "700",
  },
});
