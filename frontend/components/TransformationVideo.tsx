"use client";

/**
 * Блок «Преображение участка»: ваше видео (голая земля + дом → газон, деревья, цветы).
 * Задайте в .env.local:
 * - NEXT_PUBLIC_TRANSFORMATION_VIDEO_ID — ID видео YouTube (из ссылки ?v=XXX)
 * - или NEXT_PUBLIC_TRANSFORMATION_VIDEO_URL — прямая ссылка на mp4
 * Если не задано — показывается плейсхолдер с подсказкой.
 */
const YOUTUBE_EMBED = "https://www.youtube.com/embed";

export function TransformationVideo() {
  const youtubeId = process.env.NEXT_PUBLIC_TRANSFORMATION_VIDEO_ID;
  const videoUrl = process.env.NEXT_PUBLIC_TRANSFORMATION_VIDEO_URL;

  if (youtubeId) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-soft-lg">
        <iframe
          src={`${YOUTUBE_EMBED}/${youtubeId}?autoplay=0&rel=0`}
          title="Преображение участка"
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (videoUrl) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-soft-lg">
        <video
          controls
          className="h-full w-full object-contain"
          src={videoUrl}
        >
          Ваш браузер не поддерживает воспроизведение видео.
        </video>
      </div>
    );
  }

  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/20 bg-primary-muted/50 p-8 text-center">
      <p className="font-display text-lg font-bold text-ink">
        Ваше видео «до и после»
      </p>
      <p className="mt-2 max-w-md text-sm text-ink-muted">
        Добавьте видео преображения участка: голая земля с домом → газон, деревья, цветы.
        В <code className="rounded bg-white px-1.5 py-0.5 text-xs">.env.local</code> укажите{" "}
        <code className="rounded bg-white px-1.5 py-0.5 text-xs">NEXT_PUBLIC_TRANSFORMATION_VIDEO_ID</code> (YouTube) или{" "}
        <code className="rounded bg-white px-1.5 py-0.5 text-xs">NEXT_PUBLIC_TRANSFORMATION_VIDEO_URL</code> (mp4).
      </p>
    </div>
  );
}
