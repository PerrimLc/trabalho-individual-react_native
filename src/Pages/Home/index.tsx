import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from "react-native";
import styles from "./style";

const conversas = [
  { id: "1", title: "Conversa", subtitle: "Você: fala professor", avatarColor: "#f9c74f" },
  { id: "2", title: "Conversa2", subtitle: "Você: Tudo bem?", avatarColor: "#90be6d" },
  { id: "3", title: "Conversa3", subtitle: "Você: Boa tarde", avatarColor: "#f8961e" },
  { id: "4", title: "Conversa4", subtitle: "Você: isso foi tudo q eu consegui", avatarColor: "#f94144" },
  { id: "5", title: "Conversa5", subtitle: "Você: Com ajuda do gepeto :)?", avatarColor: "#3b7db8" },
];

type AvatarProps = {
  color: string;
  initials?: string;
  size?: number;
};

function Avatar({ color, initials = "var", size = 48 }: AvatarProps) {
  return (
    <View
      style={[
        styles.avatar,
        { backgroundColor: color, width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={[styles.avatarText, { fontSize: Math.round(size / 2.5) }]}>
        {initials}
      </Text>
    </View>
  );
}

export default function Home() {
  return (
    <View style={styles.safe}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        <View style={styles.sidebar}>
          <TouchableOpacity style={styles.sidebarButton}>
            <Avatar color="#5c5cfc" initials="L" size={42} />
          </TouchableOpacity>

          <ScrollView contentContainerStyle={styles.serverList} showsVerticalScrollIndicator={false}>
            {["G4", "G3B", "Gldpça", "SdMP"].map((s) => (
              <TouchableOpacity key={s} style={styles.serverIcon}>
                <Text style={styles.serverText}>{s[0]}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.plusButton}>
            <Text style={styles.plusText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.main}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Mensagens</Text>

            <View style={styles.searchRow}>
              <TextInput
                placeholder="Buscar"
                placeholderTextColor="#bdbdbd"
                style={styles.searchInput}
              />

              <TouchableOpacity style={styles.addFriend}>
                <Text style={styles.addFriendText}>Adicionar amigos</Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 140 }}>
            <View style={styles.topCard}>
              <View style={styles.topCardLeft}>
                <Avatar color="#2b2b2b" initials="G1" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.topCardTitle}>Grupo1</Text>
                </View>
              </View>
            </View>

            {conversas.map((c) => (
              <TouchableOpacity key={c.id} style={styles.chatRow}>
                <Avatar
                  color={c.avatarColor}
                  initials={c.title.slice(0, 2).toUpperCase()}
                />

                <View style={styles.chatContent}>
                  <Text style={styles.chatTitle}>{c.title}</Text>
                  <Text style={styles.chatSubtitle} numberOfLines={1}>
                    {c.subtitle}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.fab}>
            <Text style={styles.fabPlus}>+</Text>
          </TouchableOpacity>

          <View style={styles.bottomTab}>
            <TouchableOpacity style={styles.tabItem}>
              <Text style={[styles.tabText, styles.activeTab]}>Início</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.tabItem}>
              <Text style={styles.tabText}>Notificações</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.tabItem}>
              <Text style={styles.tabText}>Você</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
