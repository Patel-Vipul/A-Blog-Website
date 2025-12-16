import config from "../Config/config";
import { Client, Storage, ID } from "appwrite";

export class StorageService{
    client = new Client();
    storage;

    constructor(){
        this.client
        .setEndpoint(config.appwriteUrl)
        .setProject(config.appwriteProjectId);

        this.storage = new Storage(this.client);
    }

    //method to upload file
    async uploadFile(file){
        try {
            return await this.storage.createFile({
                bucketId : config.appwriteProjectBucketId,
                fileId : ID.unique(),
                file : file
            })
        } catch (error) {
            console.log("Appwrite Servide :: uploadFile :: Error!",error);
            throw error;
        }
    }

    //method to delete file
    async deleteFile(fileId){
        try {
            await this.storage.deleteFile({
                bucketId : config.appwriteProjectBucketId,
                fileId : fileId
            })
            return true;
        } catch (error) {
            console.log("Appwrite Servide :: deleteFile :: Error!",error);
            throw error;
        }
    }

    //method to preview
    previewFile(fileId){
        try {
            if(!fileId) return null;
            return this.storage.getFileView({
                bucketId : config.appwriteProjectBucketId,
                fileId : fileId
            })
        } catch (error) {
            console.log("Appwrite Servide :: previewFile :: Error!",error);
            throw error;
        }
    }

}

const storageService = new StorageService();

export default storageService;