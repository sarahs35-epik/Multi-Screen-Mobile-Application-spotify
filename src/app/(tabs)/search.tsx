import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Search({ navigation }: any) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 100 }}
    >
      <View style={styles.header}>
        <Image
          source={require("../../../assets/images/pfp.png")}
          style={styles.profile}
        />

        <Text style={styles.title}>Search</Text>

        <Image
          source={require("../../../assets/images/camera.png")}
          style={styles.camera}
        />
      </View>

      <View style={styles.searchBar}>
        <Text style={styles.searchText}>🔍 What do you want to listen to?</Text>
      </View>

      <Text style={styles.sectionTitle}>Start browsing</Text>

      <View style={styles.grid}>
        <View style={[styles.card, { backgroundColor: "#E1337A" }]}>
          <Text style={styles.cardText}>Music</Text>
        </View>

        <View style={[styles.card, { backgroundColor: "#0F6D5E" }]}>
          <Text style={styles.cardText}>Podcasts</Text>
        </View>

        <View style={[styles.card, { backgroundColor: "#2D46B9" }]}>
          <Text style={styles.cardText}>Audiobooks</Text>
        </View>

        <View style={[styles.card, { backgroundColor: "#8A2BE2" }]}>
          <Text style={styles.cardText}>Live Events</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Explore music videos</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.mvCard}>
          <Image
            source={require("../../../assets/images/mv1.png")}
            style={styles.mvImage}
          />
        </View>

        <View style={styles.mvCard}>
          <Image
            source={require("../../../assets/images/mv2.png")}
            style={styles.mvImage}
          />
        </View>

        <View style={styles.mvCard}>
          <Image
            source={require("../../../assets/images/mv1.png")}
            style={styles.mvImage}
          />
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.text}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Search")}
        >
          <Text style={styles.text}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Library")}
        >
          <Text style={styles.text}>Your Library</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Create")}
        >
          <Text style={styles.text}>Create</Text>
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
    paddingHorizontal: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  profile: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  camera: {
    width: 25,
    height: 25,
  },

  searchBar: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
  },

  searchText: {
    color: "#555",
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    height: 100,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },

  cardText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  mvCard: {
    marginRight: 12,
  },

  mvImage: {
    width: 200,
    height: 250,
    borderRadius: 15,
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
    width: 24,
    height: 24,
  },

  text: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
  },
});
