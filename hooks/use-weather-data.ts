import { useEffect, useState } from 'react'

type WeatherData = {
    temperature: number
    windspeed: number
    time: string
}

type UseWeatherResult = {
    data: WeatherData | null
    loading: boolean
    error: string | null
}

export function useWeather(
    lat: number | null,
    lon: number | null
): UseWeatherResult {
    const [data, setData] = useState<WeatherData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchWeather = async () => {
        try {
            setLoading(true)
            setError(null)

            const res = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
            )

            if (!res.ok) {
                throw new Error(`Request failed: ${res.status}`)
            }

            const json = await res.json()

            setData({
                temperature: json.current_weather.temperature,
                windspeed: json.current_weather.windspeed,
                time: json.current_weather.time,
            })
        } catch (err: any) {
            if (err.name !== 'AbortError') {
                setError(err.message ?? 'Unknown error')
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (lat == null || lon == null) return

        ;(async () => {
            await fetchWeather()
        })()
    }, [lat, lon])

    return { data, loading, error }
}
