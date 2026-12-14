'use client';

import Script from 'next/script';

// Reviewwidget van MijnDiAd: toont de gemiddelde reviewscore van Praktijk Confident.
export default function ReviewsWidget() {
  return (
    <>
      <div
        className="md-reviews-average"
        data-show-count="1"
        data-size="medium"
        data-verified="1"
        data-env="praktijkconfident"
      />
      <Script
        id="md-reviews-script"
        src="https://public.mijndiad.nl/widgets/reviews.js"
        strategy="afterInteractive"
      />
    </>
  );
}
