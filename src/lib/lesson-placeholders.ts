import type { ImageMetadata } from "astro";
import wordBlasterPlaceholder from "../assets/images/word-blaster-placeholder.png";
import pronunciationPlaceholder from "../assets/images/pronunciation-placeholder.jpg";
import grammarHeartsPlaceholder from "../assets/images/grammar-hearts-placeholder.jpg";
import speedReviewPlaceholder from "../assets/images/speed-review-placeholder.jpg";
import infoGapPlaceholder from "../assets/images/info-gap-placeholder.jpg";

const DEFAULT_LESSON_PLACEHOLDERS: Record<string, ImageMetadata> = {
  "word-blaster": wordBlasterPlaceholder,
  "pronunciation": pronunciationPlaceholder,
  "grammar-hearts": grammarHeartsPlaceholder,
  "speed-review": speedReviewPlaceholder,
  "information-gap": infoGapPlaceholder,
  "info-gap": infoGapPlaceholder,
};

export function getDefaultLessonPlaceholder(
  lessonType?: string | null
): ImageMetadata | undefined {
  if (!lessonType) return undefined;
  return DEFAULT_LESSON_PLACEHOLDERS[lessonType.toLowerCase()];
}
