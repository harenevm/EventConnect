import React from "react";

export default function EventCard({ event }) {
  const imgSrc = event?.image_path ? `http://localhost:5000${event.image_path}` : null;

  return (
    <article className="bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-2xl transform transition hover:-translate-y-1 flex flex-col">
      <div className="h-48 bg-gray-100 overflow-hidden">
        {imgSrc ? (
          <img src={imgSrc} alt={event.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
        )}
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-lg font-semibold line-clamp-1">{event.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>

        <div className="mt-auto flex gap-2">
          <a
            href={event.link || "#"}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-block bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium"
          >
            Register
          </a>
        </div>
      </div>
    </article>
  );
}
