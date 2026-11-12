import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for the ${site.appName} Android app. Audio is processed on your device only and never recorded or shared.`,
};

// Keep in sync with ClapFindPhoneApp/src/screens/PrivacyScreen.tsx
export default function PrivacyPolicyPage() {
  return (
    <article className="policy">
      <h1>Privacy Policy</h1>
      <p className="date">Effective date: {site.privacyEffectiveDate}</p>

      <div className="highlight">
        <p>
          <strong>In short:</strong> {site.appName} listens for claps on your
          phone only. Audio is never recorded, stored or sent anywhere. We
          collect no personal data.
        </p>
      </div>

      <h2>1. Overview</h2>
      <p>
        This policy explains how the {site.appName} Android app (&quot;the
        app&quot;, &quot;we&quot;, &quot;us&quot;) handles information. The app
        helps you find your phone by clapping and is built to work entirely on
        your device. We do not collect, store, sell or share any personal
        information.
      </p>

      <h2>2. Microphone</h2>
      <p>
        The app uses the microphone only to detect the sound of clapping, and
        only while clap detection is turned <strong>ON</strong>. Sound is
        analysed in real time, in memory, on your device. Audio is{" "}
        <strong>never recorded</strong>, never saved to storage and{" "}
        <strong>never sent over the internet</strong>. When you turn clap
        detection off, the microphone is released.
      </p>

      <h2>3. Permissions we use</h2>
      <ul>
        <li>
          <strong>Microphone:</strong> to hear claps.
        </li>
        <li>
          <strong>Notifications:</strong> to show that the app is listening and
          to let you stop the alarm.
        </li>
        <li>
          <strong>Foreground service (microphone):</strong> to keep listening
          while the app is in the background or the screen is off.
        </li>
        <li>
          <strong>Vibration and flashlight:</strong> to help you find your
          phone. The flashlight is turned on and off only; no photos or videos
          are taken.
        </li>
        <li>
          <strong>Audio settings:</strong> to raise the alarm volume
          temporarily. Your previous volume is restored afterwards.
        </li>
        <li>
          <strong>Wake lock:</strong> to keep detection working while the
          screen is off.
        </li>
      </ul>

      <h2>4. Data we collect</h2>
      <p>
        <strong>None.</strong> The app has no accounts, no analytics and no
        advertising, and it does not send any data to us or anyone else. Your
        settings (such as clap sensitivity) are stored only on your phone and
        are deleted when you uninstall the app.
      </p>

      <h2>5. Third parties</h2>
      <p>
        The app does not include third-party advertising or analytics SDKs and
        does not share data with third parties. If you email us, we use your
        email address only to reply to you.
      </p>

      <h2>6. Children&apos;s privacy</h2>
      <p>
        The app does not knowingly collect personal information from anyone,
        including children under 13.
      </p>

      <h2>7. Changes to this policy</h2>
      <p>
        If we update this policy, we will post the new version on this page
        and in the app, and update the effective date above.
      </p>

      <h2>8. Contact us</h2>
      <p>
        If you have any questions about this privacy policy, email us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </article>
  );
}
