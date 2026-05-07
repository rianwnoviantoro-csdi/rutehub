import 'dotenv/config';

const env = {
    MAPBOX: {
        URL: process.env.MAPBOX_BASE_URL || '',
        TOKEN: process.env.MAPBOX_ACCESS_TOKEN || '',
    }
};

export { env };
