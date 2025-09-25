import React, { useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import Animated, {
    useSharedValue,
    withRepeat,
    withTiming,
    Easing,
} from 'react-native-reanimated'

export const Spinner = () => {
    const rotation = useSharedValue(0)

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, {
                duration: 1000,
                easing: Easing.linear,
            }),
            -1, // infinite
            false
        )
    }, [rotation])

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.circle,
                    { transform: [{ rotate: `${rotation.value}deg` }] },
                ]}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    circle: {
        width: 40,
        height: 40,
        borderWidth: 4,
        borderColor: '#3498db',
        borderTopColor: 'transparent',
        borderRadius: 20,
    },
})
