import config from "../Config/config";
import {Client, ID ,Databases, TablesDB,Query } from "appwrite"

export class DatabaseService{

    client = new Client();
    // databases;
    tablesDB;

    constructor() {
        this.client
        .setEndpoint(config.appwriteUrl)
        .setProject(config.appwriteProjectId);

        // this.databases = new Databases(this.client);   
        this.tablesDB = new TablesDB(this.client);     
    }

    //OLder version
    // async createPost({title,slug,content,featuredImage,status,userId}){
    //     try {
    //         return await this.databases.createDocument({
    //             databaseId : config.appwriteProjectDatabaseId,
    //             collectionId : config.appwriteProjectDatabaseTableId,
    //             documentId: slug,
    //             data : {
    //                 title : title,
    //                 content : content,
    //                 featuredImage : featuredImage,
    //                 status : status,
    //                 userId : userId
    //             }
    //         })
    //     } catch (error) {
    //         console.log("Appwrite Servide :: createPost :: Error!");
    //         throw error;
    //     }
    // }

    //method to create rows
    async createRow({title, slug, content, featuredImage, status, userId }) {
        try {
            console.log("ah")
            const post = await this.tablesDB.createRow({
            databaseId: config.appwriteProjectDatabaseId,
            tableId : config.appwriteProjectDatabaseTableId,
            rowId: ID.unique(),
            data: {
                title : title,
                slug:slug,
                content : content,
                featuredImage : featuredImage,
                status: status,
                userId: userId
            }

            })
            console.log("ha")
            return post;
        } catch (error) {
            console.log("Appwrite Servide :: createRow :: Error!",error);
            throw error;
        }
    }

    //method to update rows
    async updateRow(rowId, {title, content, featuredImage, status}){
       try {
         const updatePost = await this.tablesDB.updateRow({
            databaseId : config.appwriteProjectDatabaseId,
            tableId : config.appwriteProjectDatabaseTableId,
            rowId : rowId,
            data : {
                title: title,
                content : content,
                featuredImage : featuredImage,
                status : status
            }
        })
        return updatePost;

       } catch (error) {
        console.log("Appwrite Service :: updateRow :: error!");
        throw error
       }
    }

    //method to delete row
    async deleteRow(slug) {
        try {
            await this.tablesDB.deleteRow({
                databaseId : config.appwriteProjectDatabaseId,
                tableId: config.appwriteProjectDatabaseTableId,
                rowId : slug
            })
            return true;
        } catch (error) {
            console.log("Appwrite Servide :: deleterow :: error!");
            throw error;
        }
    }

    //method to get a post
    async getPost(slug){
        const posts = await this.tablesDB.listRows({
            databaseId: config.appwriteProjectDatabaseId,
            tableId: config.appwriteProjectDatabaseTableId,
            queries: [Query.equal("slug",slug)]
        })

        return posts.rows[0];
    }

    // method to get all the posts
    async getPosts () {
        try {
            return await this.tablesDB.listRows({
                databaseId : config.appwriteProjectDatabaseId,
                tableId : config.appwriteProjectDatabaseTableId,
                // queries : [Query.equal("status","active")]
                queries : []
            })
        } catch (error) {
            console.log("Appwrite service :: getPosts :: ",error);
            throw error;
        }
    }

}

const databaseService = new DatabaseService();

export default databaseService
