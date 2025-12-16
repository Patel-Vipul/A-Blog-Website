const config = {
    appwriteUrl : String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectName : String(import.meta.env.VITE_APPWRITE_PROJECT_NAME),
    appwriteProjectId : String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteProjectDatabaseId : String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteProjectDatabaseTableId : String(import.meta.env.VITE_APPWRITE_TABLE_ID),
    appwriteProjectBucketId : String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
}

export default config;