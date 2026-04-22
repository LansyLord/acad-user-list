import { FlatList, StyleSheet, Text, View } from 'react-native';

import { UserCard, type UserStatus } from '@/components/user-card';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type User = {
  id: string;
  name: string;
  role: string;
  email: string;
  status: UserStatus;
};

const users: User[] = [
  {
    id: '1',
    name: 'Ana Souza',
    role: 'Desenvolvedora Mobile',
    email: 'ana.souza@email.com',
    status: 'Online',
  },
  {
    id: '2',
    name: 'Bruno Lima',
    role: 'UI Designer',
    email: 'bruno.lima@email.com',
    status: 'Offline',
  },
  {
    id: '3',
    name: 'Carla Mendes',
    role: 'Product Owner',
    email: 'carla.mendes@email.com',
    status: 'Online',
  },
  {
    id: '4',
    name: 'Diego Alves',
    role: 'Analista de Dados',
    email: 'diego.alves@email.com',
    status: 'Ausente',
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const palette = isDark ? darkTheme : lightTheme;
  const onlineCount = users.filter((user) => user.status === 'Online').length;

  return (
    <View style={[styles.screen, { backgroundColor: palette.background }]}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <Text style={[styles.kicker, { color: palette.accent }]}>Painel de contatos</Text>
              <Text style={[styles.title, { color: palette.text }]}>Lista de Usuários</Text>
              <Text style={[styles.subtitle, { color: palette.muted }]}>Um layout organizado com cards para visualizar status, cargo e contato de cada pessoa.</Text>
            </View>

            <View style={styles.summaryRow}>
              <View style={[styles.summaryCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
                <Text style={[styles.summaryLabel, { color: palette.muted }]}>Total de usuários</Text>
                <Text style={[styles.summaryValue, { color: palette.text }]}>{users.length}</Text>
              </View>

              <View style={[styles.summaryCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
                <Text style={[styles.summaryLabel, { color: palette.muted }]}>Online agora</Text>
                <Text style={[styles.summaryValue, { color: palette.text }]}>{onlineCount}</Text>
              </View>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <UserCard
            name={item.name}
            role={item.role}
            email={item.email}
            status={item.status}
            accentColor={palette.accent}
            surfaceColor={palette.card}
            borderColor={palette.border}
            textColor={palette.text}
            mutedTextColor={palette.muted}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const lightTheme = {
  background: '#eef4fb',
  card: '#ffffff',
  border: '#d8e3f1',
  text: Colors.light.text,
  muted: '#5a728b',
  accent: '#0a7ea4',
};

const darkTheme = {
  background: '#0b1220',
  card: '#111a2b',
  border: '#22314c',
  text: Colors.dark.text,
  muted: '#9eb0c8',
  accent: '#5ed3ff',
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 24,
  },
  header: {
    gap: 16,
    marginBottom: 16,
  },
  headerCopy: {
    gap: 8,
  },
  kicker: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontFamily: Fonts.rounded,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
  },
  summaryLabel: {
    fontSize: 13,
    marginBottom: 6,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  separator: {
    height: 12,
  },
});
