import React from "react";
import YouTube from "react-youtube";
import Markdown from "react-markdown";
import Image from "next/image";

const opts = {
  height: "390",
  width: "100%", // Make it responsive
  playerVars: {
    autoplay: 0, // Disable autoplay
  },
};

function ChapterContent({ chapter, content }) {
  return (
    <div>
      <div className="flex justify-center items-center bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 h-20 w-full shadow-md relative">
        <Image
          src="/logo.png"
          width={50}
          height={50}
          alt="Logo"
          className="rounded-full border-4 border-blue-500"
        />
        <h1 className="pl-2 font-serif font-bold text-xl tracking-wide text-white">
          Tech Learning
        </h1>
      </div>

      <div className="p-10">
        {/* Chapter Title and About */}
        {chapter ? (
          <>
            <h2 className="font-semibold text-3xl mb-4 text-gray-800">{chapter?.name}</h2>
            <p className="text-gray-600 mb-6">{chapter?.about}</p>
          </>
        ) : (
          <p className="text-gray-400">
            Please select a chapter to view content
          </p>
        )}

        {/* YouTube Video */}
        {content?.videoId && (
          <div className="flex justify-center items-center my-6 bg-gray-200 p-6 rounded-lg shadow-lg">
            <div className="w-full max-w-4xl">
              <YouTube
                videoId={content?.videoId}
                opts={opts}
                className="rounded-lg overflow-hidden"
              />
            </div>
          </div>
        )}

        {/* Chapter Content */}
        <div>
          {content?.content?.map((item, index) => (
            <div
              key={index}
              className="p-5 bg-blue-50 mb-5 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <h2 className="font-medium text-lg text-gray-800">{item?.title}</h2>
              <Markdown className="space-y-2 text-gray-700">
                {item?.explanation}
              </Markdown>

              {/* Render code block if available */}
              {item?.code && (
                <div className="mt-2 p-4 bg-gray-900 text-white rounded-lg">
                  <pre>
                    <code>{item?.code}</code>
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ChapterContent;
