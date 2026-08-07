import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout
      title="AhaConvert - Free Online File Converter"
      description="AhaConvert is a free online file converter for video, audio, images, documents, and more."
    >

      {/* Hero */}
      <header className={styles.hero}>
        <div className="container">
          <h1>Free Online File Converter</h1>

          <p>
            Convert video, audio, image, document, and other file formats
            online with AhaConvert.
          </p>

          <p>
            Fast, simple, and free. No software installation required.
          </p>

          <div className={styles.buttons}>
            <a
              className="button button--primary button--lg"
              href="https://www.ahaconvert.com/"
            >
              Start Converting
            </a>

            <Link
              className="button button--secondary button--lg"
              to="/docs/about-ahaconvert"
            >
              Learn More
            </Link>
          </div>
        </div>
      </header>

      <main>

        {/* Popular Converters */}
        <section className={styles.section}>
          <div className="container">

            <h2>Popular File Converters</h2>

            <p>
              Quickly convert your files into the formats you need.
            </p>

            <div className={styles.grid}>

              <div className={styles.card}>
                <h3>Video Converter</h3>
                <p>
                  Convert MP4, MOV, AVI, MKV, WebM, and other video formats.
                </p>
              </div>

              <div className={styles.card}>
                <h3>Audio Converter</h3>
                <p>
                  Convert MP3, WAV, M4A, FLAC, AAC, and other audio formats.
                </p>
              </div>

              <div className={styles.card}>
                <h3>Image Converter</h3>
                <p>
                  Convert JPG, PNG, WebP, GIF, HEIC, and other image formats.
                </p>
              </div>

              <div className={styles.card}>
                <h3>Document Converter</h3>
                <p>
                  Convert PDF and other common document formats online.
                </p>
              </div>

            </div>
          </div>
        </section>


        {/* Why AhaConvert */}
        <section className={styles.sectionAlt}>
          <div className="container">

            <h2>Why Choose AhaConvert?</h2>

            <div className={styles.grid}>

              <div className={styles.card}>
                <h3>Free to Use</h3>
                <p>
                  Convert files online without paying for expensive software.
                </p>
              </div>

              <div className={styles.card}>
                <h3>No Registration</h3>
                <p>
                  Start converting without creating an account.
                </p>
              </div>

              <div className={styles.card}>
                <h3>300+ Formats</h3>
                <p>
                  Support for hundreds of popular file formats.
                </p>
              </div>

              <div className={styles.card}>
                <h3>Works Everywhere</h3>
                <p>
                  Use AhaConvert from Windows, macOS, Linux, Android, or iOS.
                </p>
              </div>

            </div>
          </div>
        </section>


        {/* About */}
        <section className={styles.section}>
          <div className="container">

            <h2>About AhaConvert</h2>

            <p className={styles.description}>
              AhaConvert makes file conversion simple. Whether you need to
              convert a video for playback, extract audio from a video,
              change an image format, or prepare files for another device,
              you can complete the conversion directly online.
            </p>

            <Link
              className="button button--primary"
              to="/docs/about-ahaconvert"
            >
              Discover AhaConvert
            </Link>

          </div>
        </section>


        {/* CTA */}
        <section className={styles.cta}>
          <div className="container">

            <h2>Ready to Convert Your Files?</h2>

            <p>
              Choose your file and start converting in seconds.
            </p>

            <a
              className="button button--primary button--lg"
              href="https://www.ahaconvert.com/"
            >
              Convert Files Now
            </a>

          </div>
        </section>

      </main>

    </Layout>
  );
}