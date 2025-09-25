import { IconSymbol } from '@/components/ui/icon-symbol'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import ParallaxScrollView from '@/components/parallax-scroll-view'
import { Fonts } from '@/constants/theme'
import { StyleSheet } from 'react-native'
import { useWeather } from '@/hooks/use-weather-data'
import {
    requestForegroundPermissionsAsync,
    getCurrentPositionAsync,
    LocationObjectCoords,
} from 'expo-location'
import { useEffect, useState } from 'react'
import { Spinner } from '@/components/ui/spinner'

export default function WeatherScreen() {
    const [location, setLocation] = useState<LocationObjectCoords | null>(null)
    const weather = useWeather(
        location?.latitude || null,
        location?.longitude || null
    )

    useEffect(() => {
        ;(async () => {
            const { status } = await requestForegroundPermissionsAsync()
            if (status !== 'granted') {
                console.log('Permission to access location was denied')
                return
            }
            const result = await getCurrentPositionAsync()
            setLocation(result.coords)
        })()
    })

    return (
        <ParallaxScrollView
            headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
            headerImage={
                <IconSymbol
                    size={310}
                    color="#808080"
                    name="paperplane.fill"
                    style={styles.headerImage}
                />
            }
        >
            <ThemedView style={styles.titleContainer}>
                <ThemedText
                    type="title"
                    style={{
                        fontFamily: Fonts.rounded,
                    }}
                >
                    Weather
                </ThemedText>
            </ThemedView>
            <ThemedText>
                This screen will display weather information.
            </ThemedText>
            <ThemedView>
                {weather.loading ? (
                    <Spinner />
                ) : (
                    <>
                        {weather.error ? (
                            <ThemedText>Error: {weather.error}</ThemedText>
                        ) : weather.data ? (
                            <ThemedView>
                                <ThemedText>
                                    Temperature: {weather.data.temperature}°C
                                </ThemedText>
                                <ThemedText>
                                    Windspeed: {weather.data.windspeed} km/h
                                </ThemedText>
                                <ThemedText>
                                    Time:{' '}
                                    {new Date(
                                        weather.data.time
                                    ).toLocaleString()}
                                </ThemedText>
                            </ThemedView>
                        ) : (
                            <ThemedText>No data available.</ThemedText>
                        )}
                    </>
                )}
            </ThemedView>
        </ParallaxScrollView>
    )
}

const styles = StyleSheet.create({
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute',
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8,
    },
})
