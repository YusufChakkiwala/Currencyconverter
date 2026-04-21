import { useEffect , useState } from "react";

function useCurrencyInfo (currency) {

    const [data, setData] = useState({});

    useEffect(() => {
        if (!currency) return;

        const controller = new AbortController();
        const primaryUrl = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`;
        const fallbackUrl = `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`;

        const fetchRates = async () => {
            try {
                const primaryResponse = await fetch(primaryUrl, { signal: controller.signal });
                if (!primaryResponse.ok) {
                    throw new Error("Primary API request failed");
                }
                const primaryData = await primaryResponse.json();
                setData(primaryData[currency] || {});
            } catch {
                if (controller.signal.aborted) return;
                try {
                    const fallbackResponse = await fetch(fallbackUrl, { signal: controller.signal });
                    if (!fallbackResponse.ok) {
                        throw new Error("Fallback API request failed");
                    }
                    const fallbackData = await fallbackResponse.json();
                    setData(fallbackData[currency] || {});
                } catch {
                    if (!controller.signal.aborted) {
                        setData({});
                    }
                }
            }
        };

        fetchRates();

        return () => controller.abort();
    }, [currency])

    return data;
}

export default useCurrencyInfo;
