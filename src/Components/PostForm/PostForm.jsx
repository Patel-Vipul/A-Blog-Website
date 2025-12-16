import React, { useCallback, useEffect } from "react";
import { Button, Input, Select, RTE } from "./../index";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import storageService from "../../Appwrite/storage";
import databaseService from "../../Appwrite/database";
import { addPosts, updatePosts} from "../../Store/postSlice"

function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, getValues, control } =
        useForm({
            defaultValues: {
                title: post?.title || "",
                slug: post?.slug || "",
                content: post?.content || "",
                status: post?.status || "active",
            },
        });

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const userData = useSelector((state) => state.auth.userData);

    const submit = async (data) => {
    console.log("=== SUBMIT STARTED ===");
    console.log("Form data:", data);

    let fileId = null;

    if(data.image && data.image.length > 0){
        console.log("Uploading image...");
        const file = await storageService.uploadFile(data.image[0]);
        fileId = file.$id;
        console.log("Image uploaded, fileId:", fileId);
    }

    let dbPost;

    if(post){
        console.log("UPDATING existing post...");
        dbPost = await databaseService.updateRow(post.$id, {
            featuredImage: fileId ?? post.featuredImage,
            ...data
        })
        console.log("Updated post:", dbPost);
        
        if(dbPost){
            dispatch(updatePosts(dbPost));
            navigate(`/post/${dbPost.$id}`);
        }
    } else {
        console.log("CREATING new post...");
        console.log("userData:", userData);
        
        try {
            dbPost = await databaseService.createRow({
                userId: userData.$id,
                title: data.title,
                slug: data.slug,
                content: data.content,
                status: data.status,
                featuredImage: fileId || ""
            })
            
            console.log("✅ Post created successfully:", dbPost);
            
            if(dbPost){
                console.log("Dispatching addPosts to Redux...");
                dispatch(addPosts(dbPost));
                console.log("Navigating to post page...");
                navigate(`/post/${dbPost.$id}`);
            }
        } catch (error) {
            console.error("❌ Error creating post:", error);
        }
    }
    
    console.log("=== SUBMIT ENDED ===");
}

    const slugTransform = useCallback((value) => {
    if (!value || typeof value !== "string") return "";

    return (
        value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-") +
        "-" +
        Date.now()
    );
}, []);


    useEffect(()=>{
        const subscription = watch((value, {name}) => {
            if(name === "title"){
                setValue('slug',slugTransform(value.title,
                {shouldValidate: true}))
            }
        })

        return () => {
            subscription.unsubscribe()
        }
    },[watch,slugTransform,setValue])

    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input 
                    label = "Title: "
                    placeholder = "Title"
                    className = "mb-4"
                    {...register("title", {
                        required:true
                    })}
                /> 

                <Input
                    label = "Slug: "
                    placeholder = "Slug"
                    className = "mb-4"
                    readOnly
                    {...register("slug",{required:true})}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), {
                            shouldValidate: true
                        })
                    }}
                />

                <RTE
                    label="Content: " 
                    name="content"
                    control={control}
                    defaultValue={getValues("content")}
                />
            </div>

            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image : "
                    type = "file"
                    className ="mb-4"
                    accept = "image/png , image/jpg, image/jpeg, image/gif"
                    {...register("image")}
                />

                {post && (
                    <div className="w-full mb-4">
                        <img src={storageService.previewFile(post.featuredImage)} alt={post.title} className="rounded-lg" />
                    </div>
                )}

                <Select
                    options={["active", "unactive"]}
                    label = "Status"
                    className = "mb-4"
                    {...register("status", {
                        required: true
                    })}
                />

                <Button
                type="submit"
                className="w-full border bg-blue-600 cursor-pointer"
                bgColor={post ? "bg-green-500" : "undefined"}
                text={post ? "Update" : "Submit"}>
                    
                </Button>
                    
            </div>
        </form>
    )
}

export default PostForm;
