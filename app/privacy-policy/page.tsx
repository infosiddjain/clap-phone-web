import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `Privacy policy for the ${site.appName} Android app. Audio, voiceprints and lists stay on your phone.`,
};

// Keep in step with clap-phone-app/src/screens/PrivacyScreen.tsx.
export default function PrivacyPolicyPage() {
  return (
    <article className="policy">
      <h1>Privacy policy</h1>
      <p className="date">
        For the {site.appName} Android app. Effective {site.privacyEffectiveDate}
      </p>

      <p className="highlight">
        {site.appName} works entirely on your phone. It has no internet access,
        so your audio, voiceprints and lists cannot be sent to us or anyone else.
      </p>

      <h2>Microphone</h2>
      <p>
        The microphone is used only while listening is ON, or while you record or
        test a voice or sound. When listening is ON it keeps working in the
        background and with the screen off, and a notification stays visible the
        whole time. Sound is checked in memory, on your phone, and then dropped.
        The app does not keep audio recordings.
      </p>

      <h2>After a restart</h2>
      <p>
        If listening was ON when your phone restarted or the app was updated, the app brings it back. On Android 10 and older it turns on by itself. On Android 11 and newer it shows a notification, and listening starts only when you tap Turn on. If you had turned listening OFF, it stays OFF. Whenever the app is listening, its notification is visible.
      </p>

      <h2>Saved voices and sounds</h2>
      <p>
        This is optional. If you add a voice, the app records three short samples
        and turns them into numbers that describe the voice and the phrase (a
        &quot;voiceprint&quot;). A voiceprint is biometric information. The
        samples are dropped from memory once the voice is saved or you cancel.
      </p>
      <p>
        The voiceprint, and the name and phrase you typed, are stored in the
        app&apos;s private storage on your phone. They are used only to decide
        when to ring. They are not backed up or copied to another phone by the
        app.
      </p>
      <p>
        To delete one, open Voices in the app and tap the bin icon. Only add
        another person&apos;s voice if they agree.
      </p>

      <h2>Your daily list and reminders</h2>
      <p>
        The things you carry, where you keep them, and your reminder times are
        stored only on your phone. Reminders are created by the app itself, using
        your list, your battery level and whether listening is on.
      </p>

      <h2>Permissions</h2>
      <ul>
        <li>
          <strong>Microphone:</strong> to hear claps, voices and sounds.
        </li>
        <li>
          <strong>Notifications:</strong> to show that the app is listening, to
          stop the alarm, and for reminders you turn on.
        </li>
        <li>
          <strong>Foreground service:</strong> to keep listening in the
          background.
        </li>
        <li>
          <strong>Run at startup:</strong> to set your reminders again after a
          restart, and to bring listening back if you had left it ON.
        </li>
        <li>
          <strong>Vibration and flashlight:</strong> to help you find the phone.
          No photos or videos are taken.
        </li>
        <li>
          <strong>Audio settings:</strong> to raise the alarm volume, then put it
          back.
        </li>
        <li>
          <strong>Wake lock:</strong> to keep listening while the screen is off.
        </li>
      </ul>

      <h2>Data we collect</h2>
      <p>
        None. There are no accounts, ads or analytics, and the app does not have
        permission to use the internet. It also counts how often you open it and
        when it last showed a rating card. These counts stay on your phone.
      </p>

      <h2>How long data is kept, and how to delete it</h2>
      <p>
        Your settings, list and voiceprints stay on your phone until you delete them. Remove a voice or a list item in the app at any time. To erase everything, uninstall the app, or clear its storage in your phone&apos;s settings. We hold no copy, so there is nothing for us to delete.
      </p>

      <h2>How your data is protected</h2>
      <p>
        Everything is kept in the app&apos;s private storage, which Android does not let other apps read. The app has no permission to use the internet. We do not sell or share data.
      </p>

      <h2>Links to other sites</h2>
      <p>
        The app has links to our website, the developer&apos;s website, social profiles, Google Play and email. It asks you before opening one. The link opens in your browser or another app, and that service&apos;s own privacy policy applies there. The app sends no data with the link, apart from the app version in the subject of a feedback email.
      </p>

      <h2>Google Play ratings</h2>
      <p>
        The app may show the Google Play rating card. The card belongs to Google
        Play, and Google&apos;s privacy policy covers what you submit there. The
        app is not told whether you left a rating.
      </p>

      <h2>This website</h2>
      <p>
        This website sets no cookies and runs no analytics. The company that
        hosts it may keep standard server logs, such as IP addresses, for
        security.
      </p>

      <h2>If you contact us</h2>
      <p>
        If you email us, we see your email address and what you write. If you use
        the <Link href="/contact">contact form</Link> on this website, we receive
        the name, email address and message you enter, and your phone model if you
        add it. The form is delivered to us by HubForm, a form service, which
        stores the message in our inbox there.
      </p>
      <p>
        We use these details only to answer you and fix the problem you report. We
        do not sell them or use them for ads. To have your message deleted, write
        to us from the same email address.
      </p>

      <h2>Children</h2>
      <p>
        The app is not made for children under 13, and it does not collect
        information from anyone.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, we will update it here and in the app, with a new
        date.
      </p>

      <h2>Questions</h2>
      <p>
        {site.appName} is developed by {site.developer}, who is responsible for
        this policy. Write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will
        answer.
      </p>
    </article>
  );
}
