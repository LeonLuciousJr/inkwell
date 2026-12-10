import { jest } from "@jest/globals";
const mockPostRepository = { createWithTags: jest.fn(), searchPublished: jest.fn() };
const mockEventBus = { emit: jest.fn() };
jest.unstable_mockModule("../../repositories/post.repository.js", () => ({ PostRepository: mockPostRepository }));
jest.unstable_mockModule("../../events/event-bus.js", () => ({ EventBus: mockEventBus }));
const { PostService } = await import("../post.service.js");
beforeEach(() => jest.clearAllMocks());
test("publish creates a PUBLISHED post and emits post.published", async () => {
  mockPostRepository.createWithTags.mockResolvedValue({ id: "p1", title: "Hello", status: "PUBLISHED" });
  const post = await PostService.publish({ authorId: "u1", title: "Hello", body: "World" });
  expect(post.status).toBe("PUBLISHED");
  expect(mockEventBus.emit).toHaveBeenCalledWith("post.published", expect.objectContaining({ postId: "p1" }));
});
test("publish rejects an empty title", async () => {
  await expect(PostService.publish({ authorId: "u1", title: "", body: "World" })).rejects.toThrow();
});
describe("search", () => {
  test("returns matching results", async () => {
    const result = { posts: [{ id: "p1", title: "Modularity" }], hasMore: false }; mockPostRepository.searchPublished.mockResolvedValue(result);
    await expect(PostService.search({ query: "modularity" })).resolves.toEqual(result);
    expect(mockPostRepository.searchPublished).toHaveBeenCalledWith({ query: "modularity", page: 1, pageSize: 10 });
  });
  test("returns an empty list when there are no matches", async () => {
    mockPostRepository.searchPublished.mockResolvedValue({ posts: [], hasMore: false });
    await expect(PostService.search({ query: "missing" })).resolves.toEqual({ posts: [], hasMore: false });
  });
  test("passes requested page and page size", async () => {
    mockPostRepository.searchPublished.mockResolvedValue({ posts: [], hasMore: true });
    await PostService.search({ query: "design", page: 2, pageSize: 5 });
    expect(mockPostRepository.searchPublished).toHaveBeenCalledWith({ query: "design", page: 2, pageSize: 5 });
  });
  test("propagates repository failures", async () => {
    mockPostRepository.searchPublished.mockRejectedValue(new Error("database unavailable"));
    await expect(PostService.search({ query: "design" })).rejects.toThrow("database unavailable");
  });
});
