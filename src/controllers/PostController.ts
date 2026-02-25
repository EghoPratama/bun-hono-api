import { Context } from "hono";
import prisma from "../../prisma/client";

export const getPosts = async (c: Context) => {
    try {
        const posts = await prisma.post.findMany({ orderBy: { id: 'desc'}});

        return c.json({
            success: true,
            message: 'List Data Post!',
            data: posts
        }, 200);
    } catch (e: unknown) {
        console.error(`Error getting posts: ${e}`)
    }
}

export const createPost = async (c: Context) => {
    try {
        const body = await c.req.parseBody();

        const title = typeof body['title'] === 'string' ? body['title'] : ''
        const content = typeof body['content'] === 'string' ? body['content'] : ''

        const post = await prisma.post.create({
            data: {
                title: title,
                content: content,
            }
        })

        return c.json({
            success: true,
            message: 'Post Created Successfully',
            data: post
        }, 201)

    } catch (e: unknown) {
        console.error(`Error creating post: ${e}`)
    }
}

export const getPostById = async (c: Context) => {
    try {
        const postId = parseInt(c.req.param('id'))

        const post = await prisma.post.findUnique({
            where: { id: postId }
        })

        if (!post) {
            return c.json({
                success: false,
                message: 'Post not found'
            }, 404)
        }

        return c.json({
            success: true,
            message: `Detail data post by ID: ${postId}`,
            data: post
        }, 200)

    } catch (e: unknown) {
        console.error(`Error finding post: ${e}`)
    }
}

export const updatePost = async (c: Context) => {
    try {
        const postId = parseInt(c.req.param('id'))

        const body = await c.req.parseBody()

        const title = typeof body['title'] === 'string' ? body['title'] : ''
        const content = typeof body['content'] === 'string' ? body['content'] : ''

        const post = await prisma.post.update({
            where: { id: postId },
            data: {
                title: title,
                content: content,
                updatedAt: new Date(),
            }
        })

        return c.json({
            success: true,
            message: 'Post updated Successfully',
            data: post
        }, 200)
    } catch (e: unknown) {
        console.error(`Error updating post: ${e}`)
    }
}

export const deletePost = async (c: Context) => {
    try {
        const postId = parseInt(c.req.param('id'))

        await prisma.post.delete({
            where: { id: postId }
        })

        return c.json({
            success: true,
            message: 'Post deleted successfully'
        }, 200)
    } catch (e: unknown) {
        console.error(`Error deleting post: ${e}`)
    }
}