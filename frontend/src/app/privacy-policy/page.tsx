import type { Metadata } from "next";
import Link from "next/link";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Bryan Overbey",
  description: "How bryanoverbey.com and the ml-video-pipeline app handle data.",
};

export default function PrivacyPolicy() {
  return (
    <main className={styles.main}>
      <Link href="/" className={styles.back}>
        ← Bryan Overbey
      </Link>
      <h1>Privacy Policy</h1>
      <p className={styles.updated}>Last updated: 1 December 2026</p>

      <p>
        This policy covers this website, bryanoverbey.com, and ml-video-pipeline, a personal tool
        that publishes short explainer videos to its owner&apos;s own YouTube channel, Instagram
        account and TikTok account. Both are run by Bryan Overbey as an individual.
      </p>

      <h2>ml-video-pipeline and Google user data</h2>
      <p>
        <Link href="/ml-video-pipeline">ml-video-pipeline</Link> uses YouTube API Services. It signs
        in with Google only to upload the videos it makes to the owner&apos;s own YouTube channel. It
        is not offered to other people, and it does not access anyone else&apos;s Google account.
      </p>
      <ul>
        <li>
          <strong>What it accesses:</strong> one permission, the <code>youtube.upload</code> scope
          (&ldquo;Manage your YouTube videos&rdquo;), and the OAuth tokens Google issues when the
          channel owner grants it. With it, the app uploads videos and receives the ID and address
          of each video it uploaded. It does not read the channel&apos;s other videos, comments,
          subscribers, analytics or any other account data.
        </li>
        <li>
          <strong>How it uses them:</strong> to upload the videos the tool makes, with their title
          and description, and to keep a record of what it posted so it never posts the same video
          twice. Nothing else.
        </li>
        <li>
          <strong>Storage:</strong> tokens are kept encrypted in AWS Secrets Manager in the
          owner&apos;s AWS account. The record of each upload (video ID, address and time) is kept in
          a private storage bucket in the same account.
        </li>
        <li>
          <strong>Sharing:</strong> Google user data is not sold, shared with, or disclosed to any
          third party, and is not used for advertising.
        </li>
        <li>
          <strong>Retention and deletion:</strong> tokens are kept until access is revoked, then
          deleted. You can revoke ml-video-pipeline&apos;s access to a Google account at any time at{" "}
          <a href="https://security.google.com/settings/security/permissions">
            security.google.com/settings/security/permissions
          </a>
          .
        </li>
      </ul>
      <p>
        By using YouTube through this app you are also bound by the{" "}
        <a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>, and Google&apos;s
        handling of data is described in the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. ml-video-pipeline&apos;s
        use of information received from Google APIs follows the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including its Limited Use requirements.
      </p>

      <h2>ml-video-pipeline and TikTok user data</h2>
      <p>
        ml-video-pipeline uses TikTok&apos;s Login Kit and Content Posting API to post the videos it
        makes to its owner&apos;s own TikTok account, and to read how those videos perform. It is not
        offered to other people, and it does not access anyone else&apos;s TikTok account.
      </p>
      <ul>
        <li>
          <strong>What it accesses:</strong> the permissions <code>user.info.basic</code> (the
          account&apos;s name and avatar, to confirm which account is connected),{" "}
          <code>video.publish</code> (to post videos) and <code>video.list</code> (the account&apos;s
          own videos and their view, like, comment and share counts), and the tokens TikTok issues
          when the owner grants them.
        </li>
        <li>
          <strong>How it uses them:</strong> to post the videos the tool makes, and to measure how
          those videos perform so later videos can improve. Nothing else.
        </li>
        <li>
          <strong>Storage:</strong> tokens are kept encrypted in AWS Secrets Manager in the
          owner&apos;s AWS account; the counts are kept with each video&apos;s records in a private
          storage bucket in the same account.
        </li>
        <li>
          <strong>Sharing and deletion:</strong> TikTok user data is not sold, shared or used for
          advertising. Access can be revoked at any time in the TikTok app (Settings and privacy,
          Security, Manage app permissions); the tokens are then deleted.
        </li>
      </ul>

      <h2>This website</h2>
      <p>
        bryanoverbey.com does not use cookies, analytics or trackers, and does not ask for an
        account. Files you upload to a tool on this site, such as the Fuel Receipt Sorter, are used
        only to produce the result you asked for and are not shared with anyone. The hosting provider,
        Amazon Web Services, keeps standard request logs.
      </p>

      <h2>Changes and contact</h2>
      <p>
        If this policy changes, the date above changes with it. Questions about this policy can be
        sent to the support email shown on the Google sign-in screen for ml-video-pipeline.
      </p>
    </main>
  );
}
