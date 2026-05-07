import { env } from "./env.config";

export const getMapboxConfig = () => ({
    url: env.MAPBOX.URL,
    token: env.MAPBOX.TOKEN,
});
