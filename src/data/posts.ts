/**
 * The two example events next to the video on the homepage.
 * To use a real photo: put it into public/images and set `picture`, e.g. "/images/picknick.webp".
 * It is shown at 5:6, 660 x 790 pixels or more look sharp.
 */
export interface Post {
  poster: string;
  color: "orange" | "blue" | "purple" | "green";
  title: string;
  day: "today" | "saturday";
  time: string;
  location: string;
  note: string;
  picture: string | null;
}

export const posts: [Post, Post] = [
  {
    poster: "paulinho",
    color: "purple",
    title: "sunset picknick",
    day: "today",
    time: "7:00 pm",
    location: "valencia, malvarosa",
    note: "bring a blanket and something to share. we've got speakers and too many snacks.",
    picture: "/images/sunset.webp",
  },
  {
    poster: "éva",
    color: "green",
    title: "beach volleyball",
    day: "saturday",
    time: "4:00 pm",
    location: "beach, by the nets",
    note: "all levels welcome. we've got a ball, just bring water.",
    picture: "/images/volleyball.webp",
  },
];
