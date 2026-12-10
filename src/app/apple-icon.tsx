import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070708",
          borderRadius: "36px",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          width="124"
          height="124"
        >
          <path
            fill="#ffffff"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7 2H44C52.8 2 57.5 6.4 57.5 13C57.5 19.6 52.8 24 44 24H21V28.5H7V2ZM21 9.8V16.2H41.5C43.8 16.2 45 15.1 45 13C45 10.9 43.8 9.8 41.5 9.8H21Z"
          />
          <path
            fill="#38bdf8"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M57 32V38.2H51.8C53.2 39.6 54 41.4 54 43.5C54 48.2 48.8 51.2 38.5 51.2H26.5C24.4 51.2 23.4 51.9 23.4 53C23.4 54.1 24.5 54.7 27 54.7H44C52.5 54.7 56.5 57.2 56.5 61.5V62.5H43.5V61.6C43.5 60.4 42.3 59.8 39.5 59.8H21.5C13.5 59.8 9.5 57.3 9.5 53.3C9.5 50.6 11.4 48.7 15 47.8C11.2 46.5 9 44.1 9 41C9 35.8 15.2 32 28 32H57ZM29 37.8C24.2 37.8 21.8 39.1 21.8 41.4C21.8 43.7 24.2 45 29 45H35.5C40.2 45 42.6 43.7 42.6 41.4C42.6 39.1 40.2 37.8 35.5 37.8H29Z"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
