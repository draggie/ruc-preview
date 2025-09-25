import React, { useMemo } from 'react'

import { ThemedView } from '@/components/themed-view'
import { StyleSheet } from 'react-native'
import { NitroImage } from 'react-native-nitro-image'
import { Spinner } from '@/components/ui/spinner'
import { ThemedText } from '@/components/themed-text'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LegendList, LegendListRenderItemProps } from '@legendapp/list'

type Item = {
    id: string
    title: string
    url: string
}

export default function ProductsScreen() {
    const imagePool = useMemo(
        () => [
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=800&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1519985176271-adb1088fa94c?q=80&w=800&auto=format&fit=crop',
        ],
        []
    )
    const items: Item[] = useMemo(
        () =>
            Array.from({ length: 250 }).map((_, i) => ({
                id: String(i + 1),
                title: `Item #${i + 1}`,
                url: imagePool[i % imagePool.length],
            })),
        [imagePool]
    )

    const renderItem = ({ item }: LegendListRenderItemProps<Item>) => (
        <ThemedView style={styles.card}>
            <NitroImage style={styles.image} image={{ url: item.url }} />
            <ThemedText style={styles.title}>{item.title}</ThemedText>
        </ThemedView>
    )

    return (
        <SafeAreaView edges={['top']} style={styles.container}>
            <ThemedView style={styles.content}>
                <ThemedText style={styles.header}>
                    Long list with NitroImage + LegendList
                </ThemedText>
                <LegendList<Item>
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    data={items}
                    keyExtractor={(item: { id: string }) => item.id}
                    renderItem={renderItem}
                    ListFooterComponent={() => (
                        <ThemedView style={styles.footer}>
                            <Spinner />
                            <ThemedText>Loading more…</ThemedText>
                        </ThemedView>
                    )}
                />
            </ThemedView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    content: {
        flex: 1,
        paddingHorizontal: 12,
    },
    header: {
        marginTop: 8,
        marginBottom: 8,
        fontSize: 16,
        fontWeight: '600',
    },
    list: {
        flex: 1,
        width: '100%',
    },
    listContent: {
        paddingBottom: 24,
    },
    card: {
        marginBottom: 12,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#f7f7f7',
    },
    image: {
        width: '100%',
        height: 220,
        resizeMode: 'cover',
    },
    title: {
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    footer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        gap: 8,
    },
})
