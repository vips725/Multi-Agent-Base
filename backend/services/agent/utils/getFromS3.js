import mongoose from "mongoose"
import { Readable } from "stream"
import { pipeline } from "stream/promises"

export const bucket = () => new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: "files" })

// same name and arguments as before, but saves to MongoDB instead of S3
export const uploadToS3 = async (filename, buffer, contentType) => {
    await pipeline(
        Readable.from([buffer]),
        bucket().openUploadStream(filename, { metadata: { contentType } })
    )
    return filename
}