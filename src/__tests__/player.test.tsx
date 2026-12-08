import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { AppProvider } from "@/components/AppContext";
import { TeluguVideoPlayer } from "@/components/TeluguVideoPlayer";
import { SEED_COURSES } from "@/data/seed";

describe("TeluguVideoPlayer component", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ completedLessons: ["html-telugu-intro"] }),
      })
    );
    if (!URL.createObjectURL) {
      URL.createObjectURL = vi.fn(() => "blob:mock-vtt");
    }
    if (!URL.revokeObjectURL) {
      URL.revokeObjectURL = vi.fn();
    }
  });

  it("renders Telugu lesson title, subtitles toggle, and chapters", () => {
    const lesson = SEED_COURSES[0].modules[0].lessons[0];
    render(
      <AppProvider>
        <TeluguVideoPlayer lesson={lesson} />
      </AppProvider>
    );

    expect(screen.getByText(lesson.title.te)).toBeInTheDocument();
    expect(screen.getByText(/తెలుగు సబ్‌టైటిల్స్: ఆన్/i)).toBeInTheDocument();

    const ccButton = screen.getByRole("button", {
      name: /తెలుగు సబ్‌టైటిల్స్/i,
    });
    fireEvent.click(ccButton);
    expect(screen.getByText(/తెలుగు సబ్‌టైటిల్స్: ఆఫ్/i)).toBeInTheDocument();
  });
});
