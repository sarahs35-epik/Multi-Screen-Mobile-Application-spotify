import { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Library({ navigation }: any) {
  const [active, setActive] = useState("Playlists");

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topRow}>
        <Image
          source={require("../../../assets/images/pfp.png")}
          style={styles.profile}
        />

        <Text style={styles.headerTitle}>Your Library</Text>

        <View style={styles.icons}>
          <Text style={styles.iconText}>🔍</Text>
          <Text style={styles.iconText}>＋</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          onPress={() => setActive("Playlists")}
          style={[styles.tab, active === "Playlists" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              active === "Playlists" && styles.activeText,
            ]}
          >
            Playlists
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActive("By you")}
          style={[styles.tab, active === "By you" && styles.activeTab]}
        >
          <Text
            style={[styles.tabText, active === "By you" && styles.activeText]}
          >
            By you
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActive("By Spotify")}
          style={[styles.tab, active === "By Spotify" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              active === "By Spotify" && styles.activeText,
            ]}
          >
            By Spotify
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActive("Downloaded")}
          style={[styles.tab, active === "Downloaded" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              active === "Downloaded" && styles.activeText,
            ]}
          >
            Downloaded
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.recentsRow}>
        <Text style={styles.recentsText}>Recents</Text>
        <Text style={styles.gridIcon}>☷</Text>
      </View>

      <View style={styles.item}>
        <Image
          source={require("../../../assets/images/pic1.png")}
          style={styles.image}
        />
        <View>
          <Text style={styles.itemTitle}>simple</Text>
          <Text style={styles.subtitle}>✔ !</Text>
        </View>
      </View>

      <View style={styles.item}>
        <Image
          source={require("../../../assets/images/pic2.png")}
          style={styles.image}
        />
        <View>
          <Text style={styles.itemTitle}>Main Playlist</Text>
          <Text style={styles.subtitle}>!</Text>
        </View>
      </View>

      <View style={styles.item}>
        <Image
          source={require("../../../assets/images/pic3.png")}
          style={styles.image}
        />
        <View>
          <Text style={styles.itemTitle}>Playlist1</Text>
          <Text style={styles.subtitle}>!</Text>
        </View>
      </View>

      <View style={styles.item}>
        <Image
          source={require("../../../assets/images/pic4.png")}
          style={styles.image}
        />
        <View>
          <Text style={styles.itemTitle}>Liked Songs</Text>
          <Text style={styles.subtitle}>!</Text>
        </View>
      </View>

      <View style={styles.item}>
        <Image
          source={require("../../../assets/images/pic5.png")}
          style={styles.image}
        />
        <View>
          <Text style={styles.itemTitle}>K‑Pop Mix</Text>
          <Text style={styles.subtitle}>Made for you</Text>
        </View>
      </View>

      {/* ✅ Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.icon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Search")}
        >
          <Text style={styles.icon}>🔍</Text>
          <Text style={styles.navText}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Library")}
        >
          <Text style={styles.icon}>📚</Text>
          <Text style={styles.navText}>Library</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Create")}
        >
          <Text style={styles.icon}>➕</Text>
          <Text style={styles.navText}>Create</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: 50,
    paddingHorizontal: 12,
    paddingBottom: 80,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  profile: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  icons: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconText: {
    color: "#fff",
    fontSize: 20,
    marginLeft: 15,
  },

  tabs: {
    flexDirection: "row",
    marginTop: 15,
  },

  tab: {
    backgroundColor: "#2a2a2a",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
  },

  activeTab: {
    backgroundColor: "#1DB954",
  },

  tabText: {
    color: "#ccc",
  },

  activeText: {
    color: "#000",
    fontWeight: "bold",
  },

  recentsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 10,
  },

  recentsText: {
    color: "#fff",
  },

  gridIcon: {
    color: "#fff",
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 6,
    marginRight: 12,
  },

  itemTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  subtitle: {
    color: "#aaa",
    fontSize: 12,
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#111",
    paddingVertical: 10,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },

  navItem: {
    alignItems: "center",
  },

  icon: {
    fontSize: 20,
    color: "#fff",
  },

  navText: {
    color: "#fff",
    fontSize: 12,
  },
});
