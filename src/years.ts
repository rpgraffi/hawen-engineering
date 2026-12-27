// Full years since February 2010. Goes up by one every 1 February.
export const years = (now = new Date()) => now.getFullYear() - 2010 - (now.getMonth() < 1 ? 1 : 0);
