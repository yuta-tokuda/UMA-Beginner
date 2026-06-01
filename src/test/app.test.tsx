import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "@/app/App";

describe("App", () => {
  it("shows setup completion message", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "ウマビギナー" })).toBeInTheDocument();
    expect(screen.getByText("フロントエンド初期環境のセットアップが完了しています。")).toBeInTheDocument();
  });
});
