import { useMemo } from 'react';

export default function useSnowflakeImages() {
    return useMemo(() => {
        if (typeof document === 'undefined') return [];
        const create = (src) => { const img = document.createElement('img'); img.src = src; return img; };
        return [
            create('/assets/snowflake-1.svg'), create('/assets/snowflake-2.svg'), create('/assets/snowflake-3.svg'),
            create('/assets/snowflake-4.svg'), create('/assets/snowflake-5.svg'),
        ];
    }, []);
};