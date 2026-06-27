import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function home({ navigation }: any) {
  const [active, setActive] = useState("All");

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

        <TouchableOpacity
          onPress={() => setActive("All")}
          style={[styles.button, active === "All" && styles.activeButton]}
        >
          <Text
            style={[styles.buttonText, active === "All" && styles.activeText]}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActive("Music")}
          style={[styles.button, active === "Music" && styles.activeButton]}
        >
          <Text
            style={[styles.buttonText, active === "Music" && styles.activeText]}
          >
            Music
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActive("Podcasts")}
          style={[styles.button, active === "Podcasts" && styles.activeButton]}
        >
          <Text
            style={[
              styles.buttonText,
              active === "Podcasts" && styles.activeText,
            ]}
          >
            Podcasts
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActive("Audiobooks")}
          style={[
            styles.button,
            active === "Audiobooks" && styles.activeButton,
          ]}
        >
          <Text
            style={[
              styles.buttonText,
              active === "Audiobooks" && styles.activeText,
            ]}
          >
            Audiobooks
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic1.png")}
            style={{ width: 60, height: 60, borderRadius: 6 }}
          />
          <Text style={styles.cardText}>💫</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic2.png")}
            style={{ width: 60, height: 60, borderRadius: 6 }}
          />
          <Text style={styles.cardText}>simple</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic3.png")}
            style={{ width: 60, height: 60, borderRadius: 50 }}
          />
          <Text style={styles.cardText}>Laufey</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic4.png")}
            style={{ width: 60, height: 60, borderRadius: 50 }}
          />
          <Text style={styles.cardText}>Odetari</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic5.png")}
            style={{ width: 60, height: 60, borderRadius: 50 }}
          />
          <Text style={styles.cardText}>TXT</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic6.png")}
            style={{ width: 60, height: 60, borderRadius: 50 }}
          />
          <Text style={styles.cardText}>ATEEZ</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic7.png")}
            style={{ width: 60, height: 60, borderRadius: 6 }}
          />
          <Text style={styles.cardText}>Liked Songs</Text>
        </View>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/pic8.png")}
            style={{ width: 60, height: 60, borderRadius: 50 }}
          />
          <Text style={styles.cardText}>aespa</Text>
        </View>
      </View>

      <Text style={styles.section}>IT'S New Music Friday!</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.recCard}>
          <Image
            source={require("../../../assets/images/pic9.png")}
            style={styles.recImage}
          />
          <Text style={styles.recText}>Kanye West, Future, Tyler...</Text>
        </View>

        <View style={styles.recCard}>
          <Image
            source={require("../../../assets/images/pic10.png")}
            style={styles.recImage}
          />
          <Text style={styles.recText}>Catch latest music...</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Text style={styles.icon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Search")}>
          <Text style={styles.icon}>🔍</Text>
          <Text style={styles.navText}>Search</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Library")}>
          <Text style={styles.icon}>📚</Text>
          <Text style={styles.navText}>Library</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Create")}>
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
    paddingHorizontal: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  profile: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  button: {
    backgroundColor: "#222",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
  },

  activeButton: {
    backgroundColor: "#1DB954",
  },

  buttonText: {
    color: "#ccc",
  },

  activeText: {
    color: "#000",
    fontWeight: "bold",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    flexDirection: "row",
    backgroundColor: "#2a2a2a",
    borderRadius: 10,
    padding: 8,
    marginBottom: 10,
    alignItems: "center",
  },

  cardImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
  },

  cardText: {
    color: "#fff",
    marginLeft: 10,
  },

  section: {
    color: "#fff",
    fontSize: 18,
    marginTop: 20,
    marginBottom: 10,
  },

  recCard: {
    marginRight: 15,
  },

  recImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },

  recText: {
    color: "#ccc",
    width: 200,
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

  navText: {
    color: "#fff",
    fontSize: 12,
    textAlign: "center",
  },

  icon: {
    fontSize: 20,
    textAlign: "center",
    color: "#fff",
  },
});
