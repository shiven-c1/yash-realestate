import React from "react";

const videos = [
  "https://youtube.com/shorts/vXU0J0gbao4?feature=share",
  "https://youtube.com/shorts/P-CwUel5EQo?feature=share",
  "https://youtube.com/shorts/wGVfy4Eh9o4?feature=share",
  "https://youtu.be/T0JSjr-QoDE",
  "https://youtube.com/shorts/PlFKFpnvdaE?feature=share"
];

function getEmbedUrl(url: string) {
  // Convert YouTube URL to embed format
  if (url.includes("youtube.com/shorts/")) {
    const id = url.split("/").pop()?.split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("/").pop();
    return `https://www.youtube.com/embed/${id}`;
  }
  return url;
}

const PropertyVideos = () => (
  <section className="py-6 bg-muted/10">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
          Property Videos
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Watch walkthroughs and highlights of our premium properties
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {videos.map((url, idx) => (
          <div key={url} className="rounded-xl overflow-hidden shadow-lg bg-white">
            <iframe
              src={getEmbedUrl(url)}
              title={`Property Video ${idx + 1}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-48 sm:h-56 md:h-48 lg:h-40"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PropertyVideos;
