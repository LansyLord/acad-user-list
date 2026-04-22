import { StyleSheet, Text, View } from 'react-native';

export type UserStatus = 'Online' | 'Offline' | 'Ausente';

type UserCardProps = {
    name: string;
    role: string;
    email: string;
    status: UserStatus;
    accentColor: string;
    surfaceColor: string;
    borderColor: string;
    textColor: string;
    mutedTextColor: string;
};

const statusPalette: Record<UserStatus, { background: string; dot: string }> = {
    Online: {
        background: '#d9f7e8',
        dot: '#16a34a',
    },
    Offline: {
        background: '#ffe0e0',
        dot: '#ef4444',
    },
    Ausente: {
        background: '#fff1d6',
        dot: '#f59e0b',
    },
};

export function UserCard({
    name,
    role,
    email,
    status,
    accentColor,
    surfaceColor,
    borderColor,
    textColor,
    mutedTextColor,
}: UserCardProps) {
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    const currentStatus = statusPalette[status];

    return (
        <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
            <View style={[styles.avatar, { backgroundColor: accentColor }]}>
                <Text style={styles.avatarText}>{initials}</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.topRow}>
                    <Text style={[styles.name, { color: textColor }]} numberOfLines={1}>
                        {name}
                    </Text>

                    <View style={[styles.statusBadge, { backgroundColor: currentStatus.background }]}>
                        <View style={[styles.statusDot, { backgroundColor: currentStatus.dot }]} />
                        <Text style={styles.statusText}>{status}</Text>
                    </View>
                </View>

                <Text style={[styles.role, { color: mutedTextColor }]} numberOfLines={1}>
                    {role}
                </Text>
                <Text style={[styles.email, { color: mutedTextColor }]} numberOfLines={1}>
                    {email}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderRadius: 22,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 6 },
        elevation: 2,
    },
    avatar: {
        width: 58,
        height: 58,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '800',
    },
    content: {
        flex: 1,
        gap: 5,
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    name: {
        flex: 1,
        fontSize: 17,
        fontWeight: '800',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 999,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#1f2937',
        textTransform: 'uppercase',
    },
    role: {
        fontSize: 14,
    },
    email: {
        fontSize: 13,
    },
});