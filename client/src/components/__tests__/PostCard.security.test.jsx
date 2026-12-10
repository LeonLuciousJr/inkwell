import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { PostCard } from "../PostCard";
test("renders script markup as inert text", () => {
  const payload = '<script>alert("xss")</script>';
  const { container } = render(<PostCard post={{ title: "Safe", body: payload }} />);
  expect(screen.getByText(payload)).toBeInTheDocument();
  expect(container.querySelector("script")).toBeNull();
});
