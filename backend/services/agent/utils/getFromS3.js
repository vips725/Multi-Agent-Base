// relative link: Vercel -> gateway -> agent
export const getFromS3 = async (filename) => `/api/agent/files/${encodeURIComponent(filename)}`