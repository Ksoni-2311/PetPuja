import redisClient from "../config/redis.js";

export const getCache = async (key) => {
    const data = await redisClient.get(key);

    if (!data) return null;

    return JSON.parse(data);
};

export const setCache = async (
    key,
    value,
    expiry = 3600
) => {
    await redisClient.setex(
        key,
        expiry,
        JSON.stringify(value)
    );
};

export const deleteCache = async (key) => {
    await redisClient.del(key);
};