"use client";

import React from "react";
import { motion } from "motion/react";

export type FoodMood = "critical" | "soon" | "fresh" | "frozen" | "neutral";

interface FoodAvatarProps {
  emoji: string;
  name?: string;
  mood?: FoodMood;
  size?: "sm" | "md" | "lg" | "hero";
  surface?: "white" | "subtle";
  interactive?: boolean;
  showShadow?: boolean;
  className?: string;
}

const INK = "#262A27";

export function getFoodMoodMessage(
  daysLeft: number,
  zone: "refrigerated" | "frozen"
): string {
  if (zone === "frozen") return "Chilling nicely in the freezer.";
  if (daysLeft <= 1) return "Use me today — I'm on my last day!";
  if (daysLeft <= 2) return "Eat me soon while I'm still happy.";
  if (daysLeft <= 5) return "Looking fresh for the next few days.";
  return "Feeling fresh and ready whenever you are.";
}

// Bold, ultra-legible minimalist face tuned to stay razor-clear even at 24px
function CharacterFace({
  cx = 24,
  cy = 27,
  scale = 1,
  mood = "fresh",
  compact = false,
  ink = INK,
}: {
  cx?: number;
  cy?: number;
  scale?: number;
  mood?: FoodMood;
  compact?: boolean;
  ink?: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Soft blush cheeks (hidden at tiny 24px compact size for max clarity) */}
      {!compact && (
        <>
          <ellipse cx="-8.2" cy="2.2" rx="2.5" ry="1.4" fill="#F29B91" opacity="0.6" />
          <ellipse cx="8.2" cy="2.2" rx="2.5" ry="1.4" fill="#F29B91" opacity="0.6" />
        </>
      )}

      {mood === "critical" ? (
        <>
          {/* Bold > < panicked eyes */}
          <path
            d="M-7.2 -2.6 L-3.8 -0.6 L-7.2 1.4"
            stroke={ink}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M7.2 -2.6 L3.8 -0.6 L7.2 1.4"
            stroke={ink}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Clear worried "o" mouth */}
          <circle
            cx="0"
            cy="3.4"
            r="2.1"
            fill="none"
            stroke={ink}
            strokeWidth="2.1"
          />
          {/* Clean sweat drop on medium+ sizes */}
          {!compact && (
            <path
              d="M10.2 -7.2 C10.2 -7.2 12.6 -3.8 12.6 -2.2 C12.6 -0.9 11.5 0.1 10.2 0.1 C8.9 0.1 7.8 -0.9 7.8 -2.2 C7.8 -3.8 10.2 -7.2 10.2 -7.2 Z"
              fill="#92C6EB"
              stroke={ink}
              strokeWidth="1.4"
            />
          )}
        </>
      ) : mood === "soon" ? (
        <>
          {/* Bold eyes + subtle worried mouth */}
          <circle cx="-5.2" cy="-0.6" r="2.1" fill={ink} />
          <circle cx="5.2" cy="-0.6" r="2.1" fill={ink} />
          <path
            d="M-2.6 4.2 Q0 2.2 2.6 4.2"
            stroke={ink}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ) : mood === "frozen" ? (
        <>
          {/* Bold chilled sleepy curves */}
          <path
            d="M-7.4 -0.6 Q-5.2 1.8 -3 -0.6"
            stroke={ink}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M3 -0.6 Q5.2 1.8 7.4 -0.6"
            stroke={ink}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-2.2 3.2 Q0 4.8 2.2 3.2"
            stroke={ink}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ) : (
        <>
          {/* Bold happy dot eyes + crisp smile */}
          <circle cx="-5.2" cy="-0.8" r="2.15" fill={ink} />
          <circle cx="5.2" cy="-0.8" r="2.15" fill={ink} />
          <path
            d="M-2.8 2.4 Q0 4.8 2.8 2.4"
            stroke={ink}
            strokeWidth="2.15"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
    </g>
  );
}

// Simplified, bold, high-contrast SVG food characters built for small-size legibility
function renderCustomFoodCharacter(
  emoji: string,
  name: string,
  mood: FoodMood,
  compact: boolean
): React.ReactNode | null {
  const lower = name.toLowerCase();

  // 1. MILK (🥛) — Clean simple carton
  if (emoji === "🥛" || lower.includes("milk")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M14 15 L24 7 L34 15 Z"
          fill="#DCECF6"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect
          x="12"
          y="15"
          width="24"
          height="26"
          rx="6"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={28.5} scale={0.9} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 2. STEAMED BUN / DUMPLING (🥟) — Clean plump bao
  if (emoji === "🥟" || lower.includes("bun") || lower.includes("dumpling")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M7.5 31.5 C7.5 18.5, 15 11, 24 11 C33 11, 40.5 18.5, 40.5 31.5 C40.5 37, 34 39.5, 24 39.5 C14 39.5, 7.5 37, 7.5 31.5 Z"
          fill="#FFF3D9"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M24 11.5 V16.5"
          stroke="#D7BC8E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <CharacterFace cx={24} cy={28} scale={0.96} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 3. POTATOES (🥔) — Clean warm spud (no tiny freckles)
  if (emoji === "🥔" || lower.includes("potato")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M9.5 26 C8.5 16.5, 16.5 10.5, 26.5 11.5 C35.5 12.5, 40.5 19.5, 39 28.5 C37.2 37, 29 40, 20 38.5 C12.5 37, 10.5 32.5, 9.5 26 Z"
          fill="#DFB67E"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24.5} cy={25.5} scale={0.96} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 4. BLUEBERRIES (🫐) — Single bold plump berry + crisp green leaf
  if (emoji === "🫐" || lower.includes("berr")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 14.5 C21 8.5, 13.5 7.5, 11 12 C15 15.5, 19.5 16, 24 14.5 Z"
          fill="#84B858"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <circle
          cx="24"
          cy="27"
          r="13.5"
          fill="#6E89D2"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={28} scale={0.95} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 5. STEAK (🥩) — Clean cut + bold white bone dot
  if (emoji === "🥩" || lower.includes("steak") || lower.includes("beef")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M9 25 C8 15.5, 17 10, 28.5 11.5 C37 12.8, 41 20.5, 39 29 C36.8 37.5, 27 39.5, 17.5 37.5 C11.2 36, 10 31, 9 25 Z"
          fill="#DC7465"
          stroke={INK}
          strokeWidth="2.5"
        />
        <circle
          cx="32"
          cy="19.5"
          r="3.8"
          fill="#FFF8EC"
          stroke={INK}
          strokeWidth="2"
        />
        <CharacterFace cx={22} cy={27} scale={0.92} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 6. ICE CREAM (🍨) — Bold scoop + cup + cherry
  if (emoji === "🍨" || lower.includes("ice cream")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <circle
          cx="24"
          cy="9.5"
          r="3.6"
          fill="#E06256"
          stroke={INK}
          strokeWidth="2.2"
        />
        <path
          d="M11 26.5 C11 17, 16.8 12, 24 12 C31.2 12, 37 17, 37 26.5 Z"
          fill="#FFF3D6"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 26.5 H35.5 L32 39 C31.5 40.4, 30 41, 28 41 H20 C18 41, 16.5 40.4, 16 39 Z"
          fill="#F4D3C8"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={21.5} scale={0.86} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 7. EGGS (🥚) — Clean smooth egg
  if (emoji === "🥚" || lower.includes("egg")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 8.5 C32 8.5, 37.5 20, 37.5 28.5 C37.5 36.2, 31.6 41, 24 41 C16.4 41, 10.5 36.2, 10.5 28.5 C10.5 20, 16 8.5, 24 8.5 Z"
          fill="#FFF7E8"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={28} scale={0.95} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 8. BROCCOLI (🥦) — Bold fluffy crown + stem
  if (emoji === "🥦" || lower.includes("broccoli")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M19 27.5 H29 L27.8 40 C27.6 41, 26.6 41.5, 25 41.5 H23 C21.4 41.5, 20.4 41, 20.2 40 Z"
          fill="#B6D58F"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 28 C8 27.2, 7.5 20, 12.5 17.5 C12.5 11.2, 19 9, 24 11.5 C29 9, 35.5 11.2, 35.5 17.5 C40.5 20, 40 27.2, 35.5 28 Z"
          fill="#78B153"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={21.5} scale={0.9} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 9. CHICKEN (🍗) — Clean plump drumstick + simple bone
  if (emoji === "🍗" || lower.includes("chicken")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M29 29 L36.5 36.5"
          stroke={INK}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M29 29 L36.5 36.5"
          stroke="#FFF9F0"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M10.5 19.5 C10.5 12, 17.5 8.5, 25 11 C31.5 13.5, 34 22, 30.8 28 C27.5 34, 18.5 34, 13.5 29 C11.2 26.8, 10.5 23, 10.5 19.5 Z"
          fill="#DC9452"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={21} cy={22} scale={0.86} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 10. BREAD (🍞) — Clean bold toast slice
  if (emoji === "🍞" || lower.includes("bread") || lower.includes("toast")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M11.5 20 C7.5 18.8, 8.5 10.5, 16 10 H32 C39.5 10.5, 40.5 18.8, 36.5 20 V36 C36.5 38.5, 34.5 40, 32 40 H16 C13.5 40, 11.5 38.5, 11.5 36 Z"
          fill="#FFF2D6"
          stroke="#C88847"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 20 C7.5 18.8, 8.5 10.5, 16 10 H32 C39.5 10.5, 40.5 18.8, 36.5 20 V36 C36.5 38.5, 34.5 40, 32 40 H16 C13.5 40, 11.5 38.5, 11.5 36 Z"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={26.5} scale={0.92} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 11. CORN (🌽) — Clean sunny cob + 2 crisp husks
  if (emoji === "🌽" || lower.includes("corn")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect
          x="15"
          y="8.5"
          width="18"
          height="30"
          rx="9"
          fill="#F7D35B"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M15 24 C9.5 26.5, 10 37, 22 40.5 C19.5 35, 19.5 29, 15 24 Z"
          fill="#7BB352"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M33 24 C38.5 26.5, 38 37, 26 40.5 C28.5 35, 28.5 29, 33 24 Z"
          fill="#8AC162"
          stroke={INK}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={21.5} scale={0.82} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 12. RICE / SALAD / STEW BOWL (🍚 / 🍲 / 🥗) — Simple dome + bowl
  if (
    emoji === "🍚" ||
    emoji === "🍲" ||
    emoji === "🥗" ||
    lower.includes("rice") ||
    lower.includes("salad") ||
    lower.includes("braised")
  ) {
    const isSalad = emoji === "🥗" || lower.includes("salad");
    const isStew = emoji === "🍲" || lower.includes("braised");
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M11 23.5 C11.5 14.5, 17 11, 24 11 C31 11, 36.5 14.5, 37 23.5 Z"
          fill={isSalad ? "#85BA5D" : isStew ? "#E5A25D" : "#FFFFFF"}
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M8.5 23 H39.5 C39 33, 32.5 39, 24 39 C15.5 39, 9 33, 8.5 23 Z"
          fill={isStew ? "#F4E5CE" : "#E8EFE4"}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={30.5} scale={0.86} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 13. SUSHI (🍣) — Clean rice pillow + bold salmon top
  if (emoji === "🍣" || lower.includes("sushi")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect
          x="10.5"
          y="22.5"
          width="27"
          height="15"
          rx="7.5"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M8.5 24.5 C8.5 15.5, 15.5 12.5, 24 12.5 C32.5 12.5, 39.5 15.5, 39.5 24.5 C39.5 26.8, 36 27, 24 27 C12 27, 8.5 26.8, 8.5 24.5 Z"
          fill="#F08A68"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={31} scale={0.8} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 14. MUSHROOMS (🍄) — Simple cap + plump stem
  if (emoji === "🍄" || lower.includes("mushroom")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M16 25 H32 L33 37 C33 39.2, 31 40.5, 28.5 40.5 H19.5 C17 40.5, 15 39.2, 15 37 Z"
          fill="#FFF6E6"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M8.5 25.5 C8.5 14.5, 15.5 9.5, 24 9.5 C32.5 9.5, 39.5 14.5, 39.5 25.5 C39.5 27.5, 35 27.5, 24 27.5 C13 27.5, 8.5 27.5, 8.5 25.5 Z"
          fill="#C9966E"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={33.5} scale={0.82} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 15. LEAFY GREENS / CABBAGE (🥬)
  if (emoji === "🥬" || lower.includes("cabbage") || lower.includes("spinach")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 9 C33.5 9, 39.5 16, 38.5 25.5 C37.5 34.8, 31.5 40, 24 40 C16.5 40, 10.5 34.8, 9.5 25.5 C8.5 16, 14.5 9, 24 9 Z"
          fill="#8AC462"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={25.5} scale={0.95} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 16. CARROTS (🥕)
  if (emoji === "🥕" || lower.includes("carrot")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 14 V7.5 M24 13 L18.5 8.5 M24 13 L29.5 8.5"
          stroke="#6FA649"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M13.5 17 C13.5 13, 18 12.5, 24 12.5 C30 12.5, 34.5 13, 34.5 17 L28 38.5 C27.2 41, 20.8 41, 20 38.5 Z"
          fill="#F09248"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={23.5} scale={0.85} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 17. TOMATO / APPLE (🍅 / 🍎)
  if (emoji === "🍅" || emoji === "🍎" || lower.includes("tomato") || lower.includes("apple")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <circle
          cx="24"
          cy="27"
          r="13.5"
          fill="#E5685A"
          stroke={INK}
          strokeWidth="2.5"
        />
        <path
          d="M24 13.5 V9 M24 13.5 L18 11.5 M24 13.5 L30 11.5"
          stroke="#6FA649"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <CharacterFace cx={24} cy={28} scale={0.95} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 18. AVOCADO (🥑)
  if (emoji === "🥑" || lower.includes("avocado")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 8.5 C31 8.5, 37 20, 37 29 C37 36, 31.2 41, 24 41 C16.8 41, 11 36, 11 29 C11 20, 17 8.5, 24 8.5 Z"
          fill="#CBE299"
          stroke="#5F923B"
          strokeWidth="3.8"
        />
        <path
          d="M24 8.5 C31 8.5, 37 20, 37 29 C37 36, 31.2 41, 24 41 C16.8 41, 11 36, 11 29 C11 20, 17 8.5, 24 8.5 Z"
          stroke={INK}
          strokeWidth="2"
        />
        <circle
          cx="24"
          cy="30"
          r="6"
          fill="#A67249"
          stroke={INK}
          strokeWidth="2"
        />
        <CharacterFace cx={24} cy={20.5} scale={0.75} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 19. BANANA (🍌)
  if (emoji === "🍌" || lower.includes("banana")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M10.5 31.5 C15 38, 29.5 38.5, 36.5 28 C40 23, 39 14.5, 35.5 11.5 C33.8 10, 31 11.2, 31.5 13.8 C32 20.5, 26.5 26.5, 16 27 C12 27.2, 9 29, 10.5 31.5 Z"
          fill="#F9DC6D"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <CharacterFace cx={27.5} cy={29} scale={0.75} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 20. GARLIC (🧄)
  if (emoji === "🧄" || lower.includes("garlic")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 9 C26 13.5, 35.5 16.5, 37 26.5 C38 34.5, 32.5 39.5, 24 39.5 C15.5 39.5, 10 34.5, 11 26.5 C12.5 16.5, 22 13.5, 24 9 Z"
          fill="#FBF5EB"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={29.5} scale={0.9} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 21. TOFU / BUTTER / CHEESE (🧈 / 🧀)
  if (
    emoji === "🧈" ||
    emoji === "🧀" ||
    lower.includes("tofu") ||
    lower.includes("butter") ||
    lower.includes("cheese")
  ) {
    const isCheese = emoji === "🧀" || lower.includes("cheese");
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <rect
          x="9.5"
          y="14"
          width="29"
          height="22"
          rx="7"
          fill={isCheese ? "#F7D362" : "#FFF6DC"}
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={25.5} scale={0.94} mood={mood} compact={compact} />
      </svg>
    );
  }

  // 22. FRESHIE MASCOT (🙂) — Bold smiling FreshDate sprout buddy
  if (emoji === "🙂" || lower.includes("freshie")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 13 C24 8.5, 27.5 5, 33.5 4.8 C32 9.5, 28.8 12, 24 12"
          fill="#84BE58"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 12.8 C22.8 9.2, 19.5 6.8, 15 7.6 C16.8 11.2, 20 12.8, 24 12.8"
          fill="#CBE7A5"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="24"
          cy="27"
          r="14"
          fill="#FFF7E2"
          stroke={INK}
          strokeWidth="2.5"
        />
        <CharacterFace cx={24} cy={27.5} scale={1.02} mood="fresh" compact={compact} />
      </svg>
    );
  }

  return null;
}

export function FoodAvatar({
  emoji,
  name = "",
  mood = "neutral",
  size = "md",
  surface = "white",
  interactive = true,
  showShadow = false,
  className = "",
}: FoodAvatarProps) {
  const isCompact = size === "sm";
  const customArt = renderCustomFoodCharacter(emoji, name, mood, isCompact);

  const sizeConfig = {
    sm: {
      box: "w-7 h-7",
      art: "w-6 h-6",
      emoji: "text-[15px]",
    },
    md: {
      box: "w-9 h-9",
      art: "w-8 h-8",
      emoji: "text-[18px]",
    },
    lg: {
      box: "w-11 h-11",
      art: "w-10 h-10",
      emoji: "text-[22px]",
    },
    hero: {
      box: "w-16 h-16",
      art: "w-14 h-14",
      emoji: "text-[32px]",
    },
  }[size];

  const surfaceCls = surface === "subtle" ? "bg-[#F6F7F5]" : "bg-white";

  const getIdleAnimate = () => {
    if (mood === "critical") {
      return {
        rotate: [0, -5, 5, -4, 4, 0, 0],
        y: [0, -1, 0, -1, 0, 0, 0],
      };
    }
    if (mood === "soon") {
      return {
        rotate: [0, -4, 3, 0],
      };
    }
    if (size === "hero") {
      return {
        y: [0, -2.5, 0],
      };
    }
    return { rotate: 0, y: 0 };
  };

  const getIdleTransition = () => {
    if (mood === "critical") {
      return {
        duration: 2.6,
        repeat: Infinity,
        ease: "easeInOut" as const,
        times: [0, 0.08, 0.16, 0.24, 0.32, 0.42, 1],
      };
    }
    if (mood === "soon") {
      return {
        duration: 3.6,
        repeat: Infinity,
        ease: "easeInOut" as const,
      };
    }
    if (size === "hero") {
      return {
        duration: 3.2,
        repeat: Infinity,
        ease: "easeInOut" as const,
      };
    }
    return { duration: 0.2 };
  };

  return (
    <motion.div
      whileHover={interactive ? { scale: 1.06 } : undefined}
      whileTap={interactive ? { scale: 0.88 } : undefined}
      transition={{ type: "spring", stiffness: 460, damping: 20 }}
      className={`relative ${sizeConfig.box} rounded-full ${surfaceCls} flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <motion.div
        animate={getIdleAnimate()}
        transition={getIdleTransition()}
        className={`${
          customArt ? sizeConfig.art : ""
        } flex items-center justify-center will-change-transform`}
      >
        {customArt ? (
          customArt
        ) : (
          <span className={`${sizeConfig.emoji} leading-none inline-block`}>
            {emoji}
          </span>
        )}
      </motion.div>

      {showShadow && (
        <motion.span
          aria-hidden="true"
          animate={{ scaleX: [1, 0.82, 1], opacity: [0.14, 0.07, 0.14] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1 w-7 h-1.5 rounded-full bg-[#141715] blur-[1.5px] pointer-events-none"
        />
      )}
    </motion.div>
  );
}
