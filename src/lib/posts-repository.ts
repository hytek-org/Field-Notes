import "server-only";
import { createJsonPostRepository } from "./posts-json-repository";

export type {
  AutosavePostInput,
  NewPostInput,
  PostsRepository,
  UpdatePostInput,
} from "./posts-repository-contract";
export { PersistentStorageRequiredError } from "./posts-repository-contract";

const postsRepository = createJsonPostRepository();

export const {
  listAllPosts,
  findPostById,
  listPublishedPosts,
  findPublishedPost,
  findPostBySlug,
  createPost,
  updatePost,
  togglePostStatus,
  deletePost,
  autosavePost,
} = postsRepository;
