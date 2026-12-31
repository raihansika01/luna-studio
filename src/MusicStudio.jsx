
import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./MusicStudio.css";

const MOODS = [
  "Dreamy",
  "Romantic",
  "Happy",
  "Sad",
  "Chill",
  "Energetic",
  "Aesthetic",
];

export default function MusicStudio({
  session,
  selectedSong,
  onSelectSong,
  onRequestLogin,
}) {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [mood, setMood] = useState("Dreamy");
  const [tab, setTab] = useState("search");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [previewSongId, setPreviewSongId] = useState(null);

  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;

  useEffect(() => {
    if (session?.user?.id) {
      loadFavorites();
      loadMood();
    } else {
      setFavorites([]);
    }
  }, [session?.user?.id]);

  async function loadFavorites() {
    const { data, error } = await supabase
      .from("music_favorites")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError("Couldn't load your saved songs.");
      return;
    }

    setFavorites(data || []);
  }

  async function loadMood() {
    const { data } = await supabase
      .from("music_preferences")
      .select("preferred_mood")
      .maybeSingle();

    if (data?.preferred_mood) {
      setMood(data.preferred_mood);
    }
  }

  async function saveMood(value) {
    setMood(value);

    if (!session?.user?.id) return;

    const { error } = await supabase
      .from("music_preferences")
      .upsert({
        user_id: session.user.id,
        preferred_mood: value,
        updated_at: new Date().toISOString(),
      });

    if (error) setError("Couldn't save your mood preference.");
  }

  async function searchSongs(event) {
    event?.preventDefault();

    if (!query.trim()) return;

    if (!apiKey) {
      setError("YouTube API key is missing. Check your .env.local file.");
      return;
    }

    setLoading(true);
    setError("");
    setSongs([]);
    setPreviewSongId(null);

    try {
      const params = new URLSearchParams({
        part: "snippet",
        q: `${query} ${mood} music`,
        type: "video",
        maxResults: "12",
        videoEmbeddable: "true",
        safeSearch: "strict",
        key: apiKey,
      });

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?${params}`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error?.message || "YouTube search failed."
        );
      }

      const results = (result.items || []).map((item) => ({
        videoId: item.id.videoId,
        title: item.snippet.title,
        channelTitle: item.snippet.channelTitle,
        thumbnail:
          item.snippet.thumbnails?.medium?.url ||
          item.snippet.thumbnails?.default?.url,
      }));

      setSongs(results);

      if (!results.length) {
        setError("No songs found. Try another search.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function toggleFavorite(song) {
    if (!session?.user?.id) {
      onRequestLogin?.();
      return;
    }

    const saved = favorites.some(
      (item) => item.video_id === song.videoId
    );

    if (saved) {
      const { error } = await supabase
        .from("music_favorites")
        .delete()
        .eq("user_id", session.user.id)
        .eq("video_id", song.videoId);

      if (error) {
        setError("Couldn't remove this song.");
        return;
      }

      setFavorites((old) =>
        old.filter((item) => item.video_id !== song.videoId)
      );
    } else {
      const { data, error } = await supabase
        .from("music_favorites")
        .upsert(
          {
            user_id: session.user.id,
            video_id: song.videoId,
            title: song.title,
            channel_title: song.channelTitle,
            thumbnail_url: song.thumbnail,
            mood,
          },
          { onConflict: "user_id,video_id" }
        )
        .select()
        .single();

      if (error) {
        setError("Couldn't save this song.");
        return;
      }

      setFavorites((old) => [
        data,
        ...old.filter((item) => item.video_id !== song.videoId),
      ]);
    }
  }

  function chooseSong(song) {
    onSelectSong?.({
      videoId: song.videoId,
      title: song.title,
      channelTitle: song.channelTitle,
      thumbnail: song.thumbnail,
    });
  }

  function favoriteToSong(item) {
    return {
      videoId: item.video_id,
      title: item.title,
      channelTitle: item.channel_title,
      thumbnail: item.thumbnail_url,
    };
  }

  function togglePreview(song) {
    setPreviewSongId((current) =>
      current === song.videoId ? null : song.videoId
    );
  }

  const displayedSongs =
    tab === "favorites"
      ? favorites.map(favoriteToSong)
      : songs;

  return (
    <section className="music-studio" id="music-studio">
      <div className="music-heading">
        <span className="music-eyebrow">YOUR PERSONAL SOUNDTRACK</span>
        <h2>Music Studio ♡</h2>
        <p>Find the perfect song for every little moment.</p>
      </div>

      <div className="music-mood">
        <label htmlFor="music-mood">Choose your mood</label>
        <select
          id="music-mood"
          value={mood}
          onChange={(e) => saveMood(e.target.value)}
        >
          {MOODS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="music-tabs">
        <button
          type="button"
          className={tab === "search" ? "active" : ""}
          onClick={() => {
            setTab("search");
            setPreviewSongId(null);
          }}
        >
          Search songs
        </button>

        <button
          type="button"
          className={tab === "favorites" ? "active" : ""}
          onClick={() => {
            if (!session?.user?.id) {
              onRequestLogin?.();
              return;
            }
            setTab("favorites");
            setPreviewSongId(null);
          }}
        >
          ♡ My Music
        </button>
      </div>

      {tab === "search" && (
        <form className="music-search" onSubmit={searchSongs}>
          <input
            type="search"
            placeholder="Search songs, artists or music..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>
      )}

      {error && <p className="music-error">{error}</p>}

      {selectedSong && (
        <div className="selected-song">
          <div>
            <span>YOUR GIFT SOUNDTRACK</span>
            <strong>{selectedSong.title}</strong>
          </div>
          <button
            type="button"
            onClick={() => onSelectSong?.(null)}
          >
            Remove
          </button>
        </div>
      )}

      <div className="music-results">
        {displayedSongs.map((song) => {
          const isSaved = favorites.some(
            (item) => item.video_id === song.videoId
          );

          const isSelected =
            selectedSong?.videoId === song.videoId;

          const isPreviewing =
            previewSongId === song.videoId;

          return (
            <article className="music-card" key={song.videoId}>
              {isPreviewing ? (
                <div className="music-preview-player">
                  <iframe
                    key={song.videoId}
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                      song.videoId
                    )}?autoplay=1&playsinline=1&rel=0`}
                    title={`Preview: ${song.title}`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ) : (
                song.thumbnail && (
                  <img
                    src={song.thumbnail}
                    alt=""
                    loading="lazy"
                  />
                )
              )}

              <div className="music-card-info">
                <h3>{song.title}</h3>
                <p>{song.channelTitle}</p>

                <div className="music-card-actions">
                  <button
                    type="button"
                    className="music-preview-button"
                    onClick={() => togglePreview(song)}
                    aria-label={
                      isPreviewing
                        ? `Close preview of ${song.title}`
                        : `Play preview of ${song.title}`
                    }
                  >
                    {isPreviewing ? "✕ Close player" : "▶ Listen"}
                  </button>

                  <button
                    type="button"
                    onClick={() => chooseSong(song)}
                  >
                    {isSelected ? "Selected ✓" : "Add to gift"}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(song)}
                    aria-label={
                      isSaved ? "Remove from favourites" : "Save song"
                    }
                  >
                    {isSaved ? "♥ Saved" : "♡ Save"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {tab === "favorites" && favorites.length === 0 && (
        <p className="music-empty">
          Your music collection is waiting for its first song ♡
        </p>
      )}

      {tab === "search" && !loading && songs.length === 0 && !error && (
        <p className="music-empty">
          Search for a song to start building your soundtrack ♡
        </p>
      )}
    </section>
  );
}
