import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 112,
          overflow: "hidden",
          background:
            "linear-gradient(145deg, #272D29 0%, #171B18 58%, #101311 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            left: -100,
            width: 440,
            height: 440,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(134,196,86,0.22) 0%, rgba(134,196,86,0) 70%)",
          }}
        />

        {/* FreshDate Unified Emblem: Obsidian + Pure White Fridge-Calendar + Restrained Fresh Sage Accents */}
        <svg
          width="420"
          height="420"
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="184" y="54" width="28" height="62" rx="14" fill="#85C455" />
          <rect x="300" y="54" width="28" height="62" rx="14" fill="#85C455" />
          <rect
            x="124"
            y="92"
            width="264"
            height="344"
            rx="64"
            fill="#FFFFFF"
          />
          <line
            x1="124"
            y1="202"
            x2="388"
            y2="202"
            stroke="#181B19"
            strokeWidth="14"
          />
          <rect
            x="166"
            y="134"
            width="14"
            height="36"
            rx="7"
            fill="#C9CFC5"
          />
          <circle cx="340" cy="152" r="11" fill="#7AC04B" />
          <circle cx="192" cy="276" r="21" fill="#68A83E" />
          <circle cx="256" cy="276" r="21" fill="#68A83E" />
          <circle cx="320" cy="276" r="21" fill="#9BD171" />
          <circle cx="192" cy="348" r="21" fill="#9BD171" />
          <circle cx="256" cy="348" r="21" fill="#E1E5DD" />
          <circle cx="320" cy="348" r="21" fill="#E1E5DD" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
