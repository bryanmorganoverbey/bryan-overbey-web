import type { Metadata } from "next";
import Link from "next/link";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Terms of Service | Bryan Overbey",
  description: "Terms for bryanoverbey.com and the ml-video-pipeline app.",
};

export default function TermsOfService() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Bryan Overbey
      </Link>
      <h1>Terms of Service</h1>
      <p className={styles.updated}>Last updated: 1 December 2026</p>

      <p>
        These terms cover this website, bryanoverbey.com, and ml-video-pipeline, a personal tool run
        by Bryan Overbey that publishes short explainer videos to its owner&apos;s own YouTube channel,
        Instagram account and TikTok account.
      </p>

      <h2>ml-video-pipeline</h2>
      <p>
        ml-video-pipeline is for its owner&apos;s use only and is not offered as a service to anyone
        else. It uses YouTube API Services. Using YouTube through it means agreeing to the{" "}
        <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>, and Google&apos;s
        handling of data is covered by the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. It also uses
        TikTok&apos;s Login Kit and Content Posting API; using TikTok through it means agreeing to
        TikTok&apos;s{" "}
        <a href="https://www.tiktok.com/legal/terms-of-service">Terms of Service</a>. How the app
        handles data is described in its <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      <p>
        The videos it publishes are explainers made with automated tools, including AI-written
        scripts and synthetic narration. They are provided for general information, without
        warranty, and are not professional advice.
      </p>

      <h2>This website</h2>
      <p>
        The tools on this site are provided as they are, free of charge and without warranty. Use
        them at your own risk and check their results before relying on them. Do not upload anything
        you do not have the right to share.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, Bryan Overbey is not liable for any loss arising from use of
        this website or ml-video-pipeline.
      </p>

      <h2>Changes</h2>
      <p>These terms may change; the date above shows the latest version.</p>
    </main>
  );
}
