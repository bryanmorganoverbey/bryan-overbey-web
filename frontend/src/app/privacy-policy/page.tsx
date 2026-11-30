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
      <p className={styles.updated}>Last updated: 30 November 2026</p>

      <p>
        This policy covers this website, bryanoverbey.com, and ml-video-pipeline, a personal tool
        that publishes short explainer videos to its owner&apos;s own YouTube channel and Instagram
        account. Both are run by Bryan Overbey as an individual.
      </p>

      <h2>ml-video-pipeline and Google user data</h2>
      <p>
        ml-video-pipeline uses YouTube API Services. It signs in with Google only to upload videos
        to the owner&apos;s own YouTube channel and to read that channel&apos;s video statistics. It is
        not offered to other people, and it does not access anyone else&apos;s Google account.
      </p>
      <ul>
        <li>
          <strong>What it accesses:</strong> the OAuth tokens Google issues when the channel owner
          signs in, the scopes the owner grants (uploading videos, and reading the channel&apos;s
          own videos and analytics), and the IDs and statistics of videos it has posted.
        </li>
        <li>
          <strong>How it uses them:</strong> to upload the videos the tool makes, and to measure how
          those videos perform so later videos can improve. Nothing else.
        </li>
        <li>
          <strong>Storage:</strong> tokens are kept encrypted in AWS Secrets Manager in the
          owner&apos;s AWS account. Video records and statistics are kept in a private storage bucket
          in the same account.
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
