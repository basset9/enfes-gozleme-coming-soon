import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, RouterContextProvider } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";

import { Story } from "@/components/enfes/Story";

let intersect: IntersectionObserverCallback;
let paused = true;

function renderStory() {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return render(<RouterContextProvider router={router}><Story /></RouterContextProvider>);
}

beforeEach(() => {
  paused = true;
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { intersect = callback; }
    observe() {}
    disconnect() {}
  });
  vi.spyOn(HTMLMediaElement.prototype, "paused", "get").mockImplementation(() => paused);
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
    paused = false;
    this.dispatchEvent(new Event("play"));
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (this: HTMLMediaElement) {
    paused = true;
    this.dispatchEvent(new Event("pause"));
  });
});

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

function visibility(visible: boolean) {
  act(() => intersect([{ isIntersecting: visible, intersectionRatio: visible ? 1 : 0 } as IntersectionObserverEntry], {} as IntersectionObserver));
}

describe("Story video playback", () => {
  it("loads and autoplays muted only when visible, then pauses off-screen", async () => {
    renderStory();
    const video = screen.getByLabelText("Mert cooking gözleme on the sac");
    expect(video).not.toHaveAttribute("src");
    visibility(true);
    await waitFor(() => expect(screen.getByRole("button", { name: "Pause video" })).toBeVisible());
    expect(video).toHaveAttribute("src");
    expect((video as HTMLVideoElement).muted).toBe(true);
    visibility(false);
    await waitFor(() => expect(screen.getByRole("button", { name: "Play video" })).toBeVisible());
    expect(video).toHaveAttribute("src");
  });

  it("keeps a visitor's pause choice when they scroll away and back", async () => {
    renderStory();
    visibility(true);
    fireEvent.click(await screen.findByRole("button", { name: "Pause video" }));
    visibility(false);
    visibility(true);
    expect(screen.getByRole("button", { name: "Play video" })).toBeVisible();
    expect(paused).toBe(true);
  });

  it("shows Play when the browser blocks autoplay", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValue(new Error("Autoplay blocked"));
    renderStory();
    visibility(true);
    await waitFor(() => expect(screen.getByRole("button", { name: "Play video" })).toBeVisible());
    expect(paused).toBe(true);
  });

  it("retries mobile autoplay when the media becomes ready", async () => {
    const play = vi.mocked(HTMLMediaElement.prototype.play);
    play.mockRejectedValueOnce(new Error("Not ready"));
    renderStory();
    visibility(true);
    await waitFor(() => expect(play).toHaveBeenCalledTimes(1));
    fireEvent.canPlay(screen.getByLabelText("Mert cooking gözleme on the sac"));
    await waitFor(() => expect(screen.getByRole("button", { name: "Pause video" })).toBeVisible());
    expect(play).toHaveBeenCalledTimes(2);
  });

  it("retries blocked autoplay on a touch without overriding a visitor's pause", async () => {
    const play = vi.mocked(HTMLMediaElement.prototype.play);
    play.mockRejectedValueOnce(new Error("Autoplay blocked"));
    renderStory();
    visibility(true);
    await waitFor(() => expect(play).toHaveBeenCalledTimes(1));
    fireEvent.touchEnd(document);
    await waitFor(() => expect(screen.getByRole("button", { name: "Pause video" })).toBeVisible());
    fireEvent.click(screen.getByRole("button", { name: "Pause video" }));
    fireEvent.touchEnd(document);
    fireEvent.canPlay(screen.getByLabelText("Mert cooking gözleme on the sac"));
    expect(paused).toBe(true);
    expect(play).toHaveBeenCalledTimes(2);
  });
});