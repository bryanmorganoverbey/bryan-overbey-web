import type { Metadata } from "next";
import Link from "next/link";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "ml-video-pipeline | Bryan Overbey",
  description:
    "ml-video-pipeline makes short animated explainer videos and publishes them to its owner's YouTube channel.",
};

export default function MlVideoPipeline() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Bryan Overbey
      </Link>
      <h1>ml-video-pipeline</h1>
      <p className={styles.updated}>A personal tool by Bryan Overbey</p>

      <p>
        ml-video-pipeline makes short vertical explainer videos, each teaching one idea from
        science, technology, money or mathematics, and publishes them to Bryan Overbey&apos;s own
        YouTube channel as Shorts, his Instagram account as Reels, and his TikTok account. It is not
        offered to other people.
      </p>

      <h2>What it does</h2>
      <ol>
        <li>Picks a topic and writes a brief: the one idea the video teaches and its length.</li>
        <li>Writes a narration script with AI, then records it with a synthetic voice.</li>
        <li>Draws the picture: animated diagrams, charts and captions timed to the narration.</li>
        <li>Puts the video together and uploads it to the channel, with a title and description.</li>
      </ol>
      <p>
        It runs on a schedule in the owner&apos;s Amazon Web Services account, a few videos a day.
        Example:{" "}
        <a href="https://www.youtube.com/shorts/DmlNMwlj9rs">The birthday paradox</a>.
      </p>

      <h2>How it uses your Google account</h2>
      <p>
        The channel owner connects the app once by signing in with Google. It asks for one
        permission, <code>youtube.upload</code> (&ldquo;Manage your YouTube videos&rdquo; on the
        consent screen), which it uses only to upload the videos it makes to that channel. It does
        not read, change or delete anything else in the account, and it does not access any other
        Google account. See the <Link href="/privacy-policy">Privacy Policy</Link> for how the
        connection is stored and how to revoke it, and the{" "}
        <Link href="/terms-of-service">Terms of Service</Link>.
      </p>
      <p>
        ml-video-pipeline uses YouTube API Services; using YouTube through it is subject to the{" "}
        <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a> and the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.
      </p>

      <h2>How it uses your TikTok account</h2>
      <p>
        The account owner connects the app once through TikTok&apos;s Login Kit. It asks for{" "}
        <code>user.info.basic</code> (which account is connected), <code>video.publish</code> (to
        post the videos it makes) and <code>video.list</code> (to read those videos&apos; view, like,
        comment and share counts, so later videos can improve). It posts nothing else and reads
        nothing else. Using TikTok through it is subject to TikTok&apos;s{" "}
        <a href="https://www.tiktok.com/legal/terms-of-service">Terms of Service</a>; see the{" "}
        <Link href="/privacy-policy">Privacy Policy</Link> for how the connection is stored and how to
        revoke it.
      </p>
    </main>
  );
}
