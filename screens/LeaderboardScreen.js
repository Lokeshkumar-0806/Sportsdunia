import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from "react-native";

// Import JSON files
import players from "../data/players.json";
import events from "../data/events.json";

// Scoring Logic
const getPoints = (action) => {
  switch (action) {
    case "TAKE_WICKET":
      return 20;
    case "50_RUNS_MILESTONE":
      return 15;
    case "HIT_SIX":
      return 2;
    case "HIT_FOUR":
      return 1;
    default:
      return 0;
  }
};

export default function LeaderboardScreen() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updated = players.map((player) => {
      const playerEvents = events.filter((e) => e.playerId === player.id);

      let totalScore = 0;
      playerEvents.forEach((event) => {
        totalScore += getPoints(event.action);
      });

      return { ...player, score: totalScore };
    });

    updated.sort((a, b) => b.score - a.score);
    setLeaderboard(updated);
  }, []);

  const visiblePlayers = showTop
    ? leaderboard.filter((p) => p.score >= 20)
    : leaderboard;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>MVP Leaderboard 🏆</Text>
      <Text style={styles.subtitle}>
        Calculated from match events: wickets, milestones, boundaries.
      </Text>

      {/* Toggle Button */}
      <TouchableOpacity
        style={styles.toggleBtn}
        onPress={() => setShowTop(!showTop)}
      >
        <Text style={styles.toggleText}>
          {showTop ? "Show All Players" : "Show Top Performers"}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={visiblePlayers}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingTop: 10 }}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            {/* Rank Badge */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}> #{index + 1}</Text>
            </View>

            {/* Player Info */}
            <View style={{ flex: 1 }}>
              <Text style={styles.playerName}>{item.name}</Text>
              <Text style={styles.label}>MVP Score</Text>
            </View>

            {/* Score */}
            <View style={styles.scoreBox}>
              <Text style={styles.score}>{item.score}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

// ------------------- STYLES --------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0e254aff",
    padding: 20,
  },

  title: {
    color: "white",
    fontSize: 35,
    fontWeight: "800",
    marginBottom: 4,
    paddingTop: 30,
    textAlign: "center",
  },

  subtitle: {
    color: "#9CA3AF",
    fontSize: 14,
    marginBottom: 15,
    textAlign: "center",
  },

  toggleBtn: {
    backgroundColor: "#47669bff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginBottom: 15,
  },

  toggleText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },

  card: {
    backgroundColor: "#356dbbff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },

  badge: {
    backgroundColor: "#d1a01aff",
    width: 40,
    height: 38,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18,
  },

  badgeText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#000000ff",
  },

  playerName: {
    color: "white",
    fontSize: 20,
    fontWeight: "600",
  },

  label: {
    color: "#070708ff",
    fontSize: 12,
    marginTop: 2,
  },

  scoreBox: {
    backgroundColor: "#00000020",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    width: 60,
    alignItems: "center",
  },

  score: {
    fontSize: 18,
    fontWeight: "800",
    color: "#fafafaff",
  },
});
