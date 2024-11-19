import {
  GraphQLBoolean,
  GraphQLInt,
  GraphQLNonNull,
  GraphQLString,
} from "graphql";
import { CommentType } from "./type";
import { Request } from "express";
import { prisma } from "@/db";

export const createComment = {
  type: CommentType,
  args: {
    description: { type: new GraphQLNonNull(GraphQLString) },
    rating: { type: new GraphQLNonNull(GraphQLInt) },
    cityName: { type: new GraphQLNonNull(GraphQLString) },
  },
  resolve: async (
    _: unknown,
    args: { description: string; rating: number; cityName: string },
    context: { req: Request },
  ) => {
    const { description, rating, cityName } = args;
    const { req } = context;

    if (!req.cookies.auth_session) {
      throw new Error("Cannot post a comment when you are not logged in");
    }

    const user = await prisma.user.findFirst({
      where: {
        sessions: {
          some: {
            id: req.cookies.auth_session,
          },
        },
      },
    });

    if (!user) {
      throw new Error("User not found or not authenticated");
    }

    const city = await prisma.city.findUnique({
      where: {
        name: cityName,
      },
    });

    if (!city) {
      throw new Error("City not found");
    }

    const comment = await prisma.comment.create({
      data: {
        description,
        rating,
        userId: user.id,
        cityId: city.name,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    return comment;
  },
};

export const deleteComment = {
  type: GraphQLBoolean,
  args: {
    commentId: { type: new GraphQLNonNull(GraphQLInt) },
  },
  resolve: async (
    _: unknown,
    args: { commentId: number },
    context: { req: Request },
  ) => {
    const { commentId } = args;
    const { req } = context;

    if (!req.cookies.auth_session) {
      throw new Error("Cannot delete a comment when you are not logged in");
    }

    const user = await prisma.user.findFirst({
      where: {
        sessions: {
          some: {
            id: req.cookies.auth_session,
          },
        },
      },
    });

    if (!user) {
      throw new Error("User not found or not authenticated");
    }

    const comment = await prisma.comment.findUnique({
      where: {
        id: commentId,
      },
    });

    if (!comment) {
      throw new Error("Comment not found");
    }

    if (comment.userId !== user.id) {
      throw new Error("You are not authorized to delete this comment");
    }

    await prisma.comment.delete({
      where: {
        id: commentId,
      },
    });

    return true;
  },
};

export const updateComment = {
  type: CommentType,
  args: {
    cityName: { type: new GraphQLNonNull(GraphQLString) },
    description: { type: GraphQLString },
    rating: { type: GraphQLInt },
  },
  resolve: async (
    _: unknown,
    args: { cityName: string; description: string; rating: number },
    context: { req: Request },
  ) => {
    const { cityName, description, rating } = args;
    const { req } = context;

    if (!req.cookies.auth_session) {
      throw new Error("Cannot edit a comment when you are not logged in");
    }

    const user = await prisma.user.findFirst({
      where: {
        sessions: {
          some: {
            id: req.cookies.auth_session,
          },
        },
      },
    });

    if (!user) {
      throw new Error("User not found or not authenticated");
    }

    const comment = await prisma.comment.findFirst({
      where: {
        userId: user.id,
        cityId: cityName,
      },
    });

    if (!comment) {
      throw new Error(
        "Comment not found or you are not authorized to edit this comment",
      );
    }

    const updatedComment = await prisma.comment.update({
      where: {
        id: comment.id,
      },
      data: {
        ...(description && { description }),
        ...(rating !== undefined && { rating }),
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    return updatedComment;
  },
};
