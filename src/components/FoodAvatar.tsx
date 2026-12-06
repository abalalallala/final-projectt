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

const INK = "#2A2E2B";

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

// Expressive minimalist kawaii face drawn directly onto each handcrafted food character
function CharacterFace({
  cx = 24,
  cy = 27,
  scale = 1,
  mood = "fresh",
  ink = INK,
}: {
  cx?: number;
  cy?: number;
  scale?: number;
  mood?: FoodMood;
  ink?: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Soft rosy blush cheeks */}
      <ellipse cx="-6.8" cy="1.8" rx="2.1" ry="1.2" fill="#F29B91" opacity="0.65" />
      <ellipse cx="6.8" cy="1.8" rx="2.1" ry="1.2" fill="#F29B91" opacity="0.65" />

      {mood === "critical" ? (
        <>
          {/* Cute panicked > < eyes */}
          <path
            d="M-6.2 -2.2 L-3.6 -0.7 L-6.2 0.8"
            stroke={ink}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M6.2 -2.2 L3.6 -0.7 L6.2 0.8"
            stroke={ink}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Tiny wavy worried mouth */}
          <path
            d="M-2.4 2.8 Q-1.2 1.6 0 2.8 Q1.2 4 2.4 2.8"
            stroke={ink}
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tiny sweat drop on temple */}
          <path
            d="M8.8 -5.8 C8.8 -5.8 10.6 -3.3 10.6 -2.1 C10.6 -1.1 9.8 -0.3 8.8 -0.3 C7.8 -0.3 7 -1.1 7 -2.1 C7 -3.3 8.8 -5.8 8.8 -5.8 Z"
            fill="#93C5E8"
            stroke={ink}
            strokeWidth="1.1"
          />
        </>
      ) : mood === "soon" ? (
        <>
          {/* Cute slightly anxious eyes with upturned brows */}
          <circle cx="-4.4" cy="-0.4" r="1.45" fill={ink} />
          <circle cx="4.4" cy="-0.4" r="1.45" fill={ink} />
          <path
            d="M-6.2 -3.3 L-3.4 -4.1 M6.2 -3.3 L3.4 -4.1"
            stroke={ink}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Tiny surprised "o" mouth */}
          <circle
            cx="0"
            cy="2.4"
            r="1.5"
            fill="none"
            stroke={ink}
            strokeWidth="1.5"
          />
        </>
      ) : mood === "frozen" ? (
        <>
          {/* Cozy chilled sleepy eyes */}
          <path
            d="M-6.2 -0.8 Q-4.4 1.1 -2.6 -0.8"
            stroke={ink}
            strokeWidth="1.65"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M2.6 -0.8 Q4.4 1.1 6.2 -0.8"
            stroke={ink}
            strokeWidth="1.65"
            strokeLinecap="round"
            fill="none"
          />
          {/* Peaceful little smile */}
          <path
            d="M-1.8 2.2 Q0 3.6 1.8 2.2"
            stroke={ink}
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ) : (
        <>
          {/* Bright happy dot eyes + tiny glint + gentle smile */}
          <circle cx="-4.5" cy="-0.7" r="1.5" fill={ink} />
          <circle cx="4.5" cy="-0.7" r="1.5" fill={ink} />
          <circle cx="-4.9" cy="-1.2" r="0.45" fill="#FFFFFF" />
          <circle cx="4.1" cy="-1.2" r="0.45" fill="#FFFFFF" />
          <path
            d="M-2.2 1.8 Q0 3.7 2.2 1.8"
            stroke={ink}
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
    </g>
  );
}

// Handcrafted editorial-kawaii SVG character for each food item
function renderCustomFoodCharacter(
  emoji: string,
  name: string,
  mood: FoodMood
): React.ReactNode | null {
  const lower = name.toLowerCase();

  // 1. MILK (🥛) — Charming milk carton character
  if (emoji === "🥛" || lower.includes("milk")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Carton roof */}
        <path
          d="M15 14 L24 7 L33 14 Z"
          fill="#E5F1F8"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <rect
          x="19"
          y="7"
          width="10"
          height="3.2"
          rx="1.5"
          fill="#D3E6F3"
          stroke={INK}
          strokeWidth="1.8"
        />
        {/* Carton body */}
        <rect
          x="13.5"
          y="14"
          width="21"
          height="26"
          rx="5"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Soft milk label band */}
        <path
          d="M14.5 19 H33.5 V23.5 H14.5 Z"
          fill="#DCECF6"
        />
        <CharacterFace cx={24} cy={29.5} scale={0.85} mood={mood} />
      </svg>
    );
  }

  // 2. STEAMED BUN / DUMPLING (🥟) — Plump pleated bao/dumpling
  if (emoji === "🥟" || lower.includes("bun") || lower.includes("dumpling")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M9 31 C9 19, 16 12, 24 12 C32 12, 39 19, 39 31 C39 36, 33 38.5, 24 38.5 C15 38.5, 9 36, 9 31 Z"
          fill="#FFF4DD"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Delicate top pleats */}
        <path
          d="M24 12.5 V17.5 M19.5 14 L21.8 18 M28.5 14 L26.2 18"
          stroke="#D7BD91"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <CharacterFace cx={24} cy={28} scale={0.92} mood={mood} />
      </svg>
    );
  }

  // 3. POTATOES (🥔) — Cozy plump golden-ochre spud
  if (emoji === "🥔" || lower.includes("potato")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M11 26 C10 17, 17 11.5, 26 12.5 C34.5 13.5, 39 20, 37.5 28.5 C36 36, 28.5 39, 20.5 37.5 C13.5 36.2, 11.8 32, 11 26 Z"
          fill="#DFB67E"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Cute potato freckles */}
        <circle cx="16.5" cy="18.5" r="1.1" fill="#B98B52" />
        <circle cx="32.5" cy="18" r="1" fill="#B98B52" />
        <circle cx="32" cy="33" r="1.1" fill="#B98B52" />
        <CharacterFace cx={24} cy={26} scale={0.92} mood={mood} />
      </svg>
    );
  }

  // 4. BLUEBERRIES (🫐) — Plump indigo berry with leafy crown
  if (emoji === "🫐" || lower.includes("berr")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Little back buddy berry */}
        <circle
          cx="32"
          cy="21"
          r="8.5"
          fill="#627BC2"
          stroke={INK}
          strokeWidth="2"
        />
        {/* Fresh leaf */}
        <path
          d="M22 14 C19 9, 13 8.5, 11 12.5 C14.5 15, 18.5 15.5, 22 14 Z"
          fill="#84B858"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Main plump berry */}
        <circle
          cx="22"
          cy="27"
          r="12"
          fill="#7089D1"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Soft highlight */}
        <ellipse
          cx="17.5"
          cy="21"
          rx="2.6"
          ry="1.5"
          transform="rotate(-28 17.5 21)"
          fill="#A9BCEF"
        />
        <CharacterFace cx={22} cy={28.5} scale={0.85} mood={mood} />
      </svg>
    );
  }

  // 5. STEAK (🥩) — Soft coral-terracotta marbled cut
  if (emoji === "🥩" || lower.includes("steak") || lower.includes("beef")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M11 25 C10 16, 18 11, 28 12.5 C36 13.8, 39.5 21, 37.5 29 C35.5 36.5, 26.5 38.5, 18 36.5 C12.5 35.2, 11.6 30.5, 11 25 Z"
          fill="#D96B5D"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Inner tender cut + cute bone */}
        <path
          d="M14.5 24.5 C14 19, 19.5 15.5, 27 16.5 C32.5 17.3, 35 22, 33.5 27.5 C32 32.5, 25.5 34, 19.5 32.8 C15.8 32, 14.8 28.5, 14.5 24.5 Z"
          fill="#E58577"
        />
        <circle
          cx="30.5"
          cy="21"
          r="3.2"
          fill="#FFF8EC"
          stroke={INK}
          strokeWidth="1.6"
        />
        <CharacterFace cx={22.5} cy={26.5} scale={0.86} mood={mood} />
      </svg>
    );
  }

  // 6. ICE CREAM (🍨) — Cozy scoop in cup with cherry
  if (emoji === "🍨" || lower.includes("ice cream")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Cherry */}
        <circle
          cx="24"
          cy="10.5"
          r="3.2"
          fill="#E06256"
          stroke={INK}
          strokeWidth="1.8"
        />
        {/* Creamy scoop */}
        <path
          d="M12.5 26 C12.5 17.5, 17.5 13, 24 13 C30.5 13, 35.5 17.5, 35.5 26 Z"
          fill="#FFF3D6"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Little cup */}
        <path
          d="M14 26 H34 L31 37.5 C30.6 39, 29.2 40, 27.5 40 H20.5 C18.8 40, 17.4 39, 17 37.5 Z"
          fill="#F4D3C8"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={22.2} scale={0.82} mood={mood} />
      </svg>
    );
  }

  // 7. EGGS (🥚) — Smooth warm ivory egg character
  if (emoji === "🥚" || lower.includes("egg")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 9.5 C31 9.5, 36 20.5, 36 28.5 C36 35.5, 30.8 40, 24 40 C17.2 40, 12 35.5, 12 28.5 C12 20.5, 17 9.5, 24 9.5 Z"
          fill="#FFF8EC"
          stroke={INK}
          strokeWidth="2.1"
        />
        <ellipse
          cx="18.5"
          cy="18.5"
          rx="2.1"
          ry="3.6"
          transform="rotate(20 18.5 18.5)"
          fill="#FFFFFF"
        />
        <CharacterFace cx={24} cy={28} scale={0.9} mood={mood} />
      </svg>
    );
  }

  // 8. BROCCOLI (🥦) — Fluffy sage-green tree character
  if (emoji === "🥦" || lower.includes("broccoli")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Stem */}
        <path
          d="M19.5 27 H28.5 L27.5 39 C27.3 40.2, 26.3 41, 25 41 H23 C21.7 41, 20.7 40.2, 20.5 39 Z"
          fill="#B6D58F"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Fluffy crown */}
        <path
          d="M14 27 C9.8 26.5, 9 20, 13.5 17.8 C13.5 12.2, 19.5 10, 24 12.2 C28.5 10, 34.5 12.2, 34.5 17.8 C39 20, 38.2 26.5, 34 27 Z"
          fill="#78B153"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={21.5} scale={0.85} mood={mood} />
      </svg>
    );
  }

  // 9. CHICKEN (🍗) — Golden drumstick buddy
  if (emoji === "🍗" || lower.includes("chicken")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Crisp white bone */}
        <path
          d="M29 29 L35.5 35.5"
          stroke={INK}
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        <path
          d="M29 29 L35.5 35.5"
          stroke="#FFF9F0"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle
          cx="37.2"
          cy="34.2"
          r="2.8"
          fill="#FFF9F0"
          stroke={INK}
          strokeWidth="1.9"
        />
        <circle
          cx="34.2"
          cy="37.2"
          r="2.8"
          fill="#FFF9F0"
          stroke={INK}
          strokeWidth="1.9"
        />
        {/* Plump golden meat */}
        <path
          d="M12.5 19.5 C12.5 13, 18.5 9.5, 25 12 C31 14.3, 33.5 22, 30.5 27.5 C27.5 33, 19.5 33, 15 28.5 C13 26.5, 12.5 23, 12.5 19.5 Z"
          fill="#D99252"
          stroke={INK}
          strokeWidth="2.1"
        />
        <CharacterFace cx={21.5} cy={22} scale={0.82} mood={mood} />
      </svg>
    );
  }

  // 10. BREAD (🍞) — Cozy golden toast slice
  if (emoji === "🍞" || lower.includes("bread") || lower.includes("toast")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M13 20 C9.5 19, 10 12, 16.5 11.5 C20 11.2, 28 11.2, 31.5 11.5 C38 12, 38.5 19, 35 20 V35 C35 37.5, 33 39, 30.5 39 H17.5 C15 39, 13 37.5, 13 35 Z"
          fill="#D89A5B"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M16 20.5 C13.8 19.5, 14.5 15, 18 14.8 H30 C33.5 15, 34.2 19.5, 32 20.5 V34.2 C32 35.4, 31 36.2, 29.8 36.2 H18.2 C17 36.2, 16 35.4, 16 34.2 Z"
          fill="#FFF3D9"
        />
        <CharacterFace cx={24} cy={26.5} scale={0.86} mood={mood} />
      </svg>
    );
  }

  // 11. CORN (🌽) — Sunny cob tucked in green leaves
  if (emoji === "🌽" || lower.includes("corn")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Corn cob */}
        <rect
          x="16.5"
          y="9.5"
          width="15"
          height="28"
          rx="7.5"
          fill="#F7D35B"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Green husk leaves */}
        <path
          d="M16.5 24 C11 26, 11 36, 22 39.5 C19.5 34.5, 19.5 29, 16.5 24 Z"
          fill="#7AB252"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M31.5 24 C37 26, 37 36, 26 39.5 C28.5 34.5, 28.5 29, 31.5 24 Z"
          fill="#8AC162"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={21.5} scale={0.78} mood={mood} />
      </svg>
    );
  }

  // 12. RICE / BOWL (🍚 / 🍲 / 🥗) — Cozy ceramic bowl character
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
        {/* Fluffy contents */}
        {isSalad ? (
          <>
            <circle cx="17" cy="21" r="6" fill="#7FB457" stroke={INK} strokeWidth="2" />
            <circle cx="24" cy="18.5" r="6.5" fill="#92C56A" stroke={INK} strokeWidth="2" />
            <circle cx="31" cy="21" r="6" fill="#72A94B" stroke={INK} strokeWidth="2" />
            <circle cx="28" cy="18" r="2.6" fill="#E3675B" stroke={INK} strokeWidth="1.5" />
          </>
        ) : isStew ? (
          <>
            <path
              d="M12 24 C13 17, 19 14.5, 24 14.5 C29 14.5, 35 17, 36 24 Z"
              fill="#E5A25D"
              stroke={INK}
              strokeWidth="2"
            />
            <circle cx="20" cy="19.5" r="2.4" fill="#82B65A" />
            <circle cx="28" cy="19" r="2.4" fill="#D96B5D" />
          </>
        ) : (
          <path
            d="M12 24 C12.5 16, 17.5 12.5, 24 12.5 C30.5 12.5, 35.5 16, 36 24 Z"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="2.1"
          />
        )}
        {/* Cozy bowl */}
        <path
          d="M10 23.5 H38 C37.5 32.5, 31.5 38, 24 38 C16.5 38, 10.5 32.5, 10 23.5 Z"
          fill={isStew ? "#F4E5CE" : isSalad ? "#F2F5EC" : "#E8EFE4"}
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={30.2} scale={0.8} mood={mood} />
      </svg>
    );
  }

  // 13. SUSHI (🍣) — Cute salmon nigiri
  if (emoji === "🍣" || lower.includes("sushi")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Rice cushion */}
        <rect
          x="12"
          y="23"
          width="24"
          height="13.5"
          rx="6.5"
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Salmon topping */}
        <path
          d="M10 25 C10 17, 16 14, 24 14 C32 14, 38 17, 38 25 C38 27, 35 27.5, 32 26.5 H16 C13 27.5, 10 27, 10 25 Z"
          fill="#F08A68"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Salmon stripes */}
        <path
          d="M18 15.5 L15.5 23 M25 14.8 L22.5 23 M32 16 L29.5 23"
          stroke="#FBE1D4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <CharacterFace cx={24} cy={30.5} scale={0.76} mood={mood} />
      </svg>
    );
  }

  // 14. MUSHROOMS (🍄) — Plump woodland mushroom character
  if (emoji === "🍄" || lower.includes("mushroom")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Stem */}
        <path
          d="M17.5 25 H30.5 L31.5 36.5 C31.6 38.5, 29.8 40, 27.8 40 H20.2 C18.2 40, 16.4 38.5, 16.5 36.5 Z"
          fill="#FFF6E6"
          stroke={INK}
          strokeWidth="2.1"
        />
        {/* Rounded cap */}
        <path
          d="M10 25.5 C10 15.5, 16 10.5, 24 10.5 C32 10.5, 38 15.5, 38 25.5 C38 27.5, 34 27.5, 24 27.5 C14 27.5, 10 27.5, 10 25.5 Z"
          fill="#C9966E"
          stroke={INK}
          strokeWidth="2.1"
        />
        <circle cx="18" cy="17.5" r="2.2" fill="#F2DEC6" />
        <circle cx="29.5" cy="18.5" r="1.8" fill="#F2DEC6" />
        <CharacterFace cx={24} cy={33.2} scale={0.78} mood={mood} />
      </svg>
    );
  }

  // 15. LEAFY GREENS / CABBAGE (🥬) — Fresh crisp green leaf buddy
  if (emoji === "🥬" || lower.includes("cabbage") || lower.includes("spinach")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 10 C32.5 10, 38 16.5, 37 25.5 C36 34, 30.5 39, 24 39 C17.5 39, 12 34, 11 25.5 C10 16.5, 15.5 10, 24 10 Z"
          fill="#8AC462"
          stroke={INK}
          strokeWidth="2.1"
        />
        <path
          d="M24 39 V22"
          stroke="#DCEEC9"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <CharacterFace cx={24} cy={25} scale={0.88} mood={mood} />
      </svg>
    );
  }

  // 16. CARROTS (🥕) — Sweet plump carrot buddy
  if (emoji === "🥕" || lower.includes("carrot")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 14 V8 M24 13 L19 9 M24 13 L29 9"
          stroke="#6FA649"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M15 17 C15 13.5, 19 13, 24 13 C29 13, 33 13.5, 33 17 L27.5 37.5 C26.8 40, 21.2 40, 20.5 37.5 Z"
          fill="#F09248"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={23} scale={0.8} mood={mood} />
      </svg>
    );
  }

  // 17. TOMATO / APPLE (🍅 / 🍎) — Plump cheerful red fruit
  if (emoji === "🍅" || emoji === "🍎" || lower.includes("tomato") || lower.includes("apple")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <circle
          cx="24"
          cy="26.5"
          r="12.5"
          fill="#E5685A"
          stroke={INK}
          strokeWidth="2.1"
        />
        <path
          d="M24 14 V10 M24 14 C21 11.5, 17 12.5, 16.5 15 M24 14 C27 11.5, 31 12.5, 31.5 15"
          stroke="#6FA649"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <CharacterFace cx={24} cy={27.5} scale={0.88} mood={mood} />
      </svg>
    );
  }

  // 18. AVOCADO (🥑) — Cozy half-avocado with happy pit
  if (emoji === "🥑" || lower.includes("avocado")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 9.5 C30 9.5, 35.5 20.5, 35.5 29 C35.5 35.5, 30.5 40, 24 40 C17.5 40, 12.5 35.5, 12.5 29 C12.5 20.5, 18 9.5, 24 9.5 Z"
          fill="#6C9E46"
          stroke={INK}
          strokeWidth="2.1"
        />
        <path
          d="M24 13 C28.5 13, 32.5 21.5, 32.5 28.5 C32.5 33.5, 28.8 36.8, 24 36.8 C19.2 36.8, 15.5 33.5, 15.5 28.5 C15.5 21.5, 19.5 13, 24 13 Z"
          fill="#CBE299"
        />
        <circle
          cx="24"
          cy="29.5"
          r="6.2"
          fill="#A67249"
          stroke={INK}
          strokeWidth="1.8"
        />
        <CharacterFace cx={24} cy={21.5} scale={0.7} mood={mood} />
      </svg>
    );
  }

  // 19. BANANA (🍌) — Cheerful curved sunny banana
  if (emoji === "🍌" || lower.includes("banana")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M12 31 C16 37, 29 37.5, 35.5 28 C38.5 23.5, 38 16, 35 12.5 C33.5 11, 31 12, 31.2 14.2 C31.8 20.5, 26.5 26.5, 16.5 27 C13 27.2, 10.5 28.8, 12 31 Z"
          fill="#F9DC6D"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <CharacterFace cx={27} cy={28.5} scale={0.72} mood={mood} />
      </svg>
    );
  }

  // 20. GARLIC (🧄) — Cozy cream garlic bulb
  if (emoji === "🧄" || lower.includes("garlic")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        <path
          d="M24 10 C25.8 14, 34 17, 35.5 26.5 C36.5 33.5, 31.5 38.5, 24 38.5 C16.5 38.5, 11.5 33.5, 12.5 26.5 C14 17, 22.2 14, 24 10 Z"
          fill="#FBF5EB"
          stroke={INK}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <CharacterFace cx={24} cy={29} scale={0.84} mood={mood} />
      </svg>
    );
  }

  // 21. TOFU / BUTTER / CHEESE (🧈 / 🧀) — Plump warm block buddy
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
          x="11.5"
          y="15.5"
          width="25"
          height="20"
          rx="6"
          fill={isCheese ? "#F7D362" : "#FFF6DC"}
          stroke={INK}
          strokeWidth="2.1"
        />
        {isCheese && (
          <>
            <circle cx="16.5" cy="20.5" r="2" fill="#E3B53B" />
            <circle cx="31.5" cy="30.5" r="1.8" fill="#E3B53B" />
          </>
        )}
        <CharacterFace cx={24} cy={26} scale={0.86} mood={mood} />
      </svg>
    );
  }

  // 22. FRESHIE MASCOT (🙂) — Handcrafted smiling FreshDate sprout buddy!
  if (emoji === "🙂" || lower.includes("freshie")) {
    return (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
        {/* Cute sprout on top of head */}
        <path
          d="M24 13.5 C24 9.5, 26.8 6, 32.5 5.5 C31.2 9.8, 28.2 12, 24 12"
          fill="#84BE58"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 13 C23 9.8, 20.2 7.2, 16 8 C17.5 11.2, 20.5 12.8, 24 12.8"
          fill="#CBE7A5"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cozy cream round head */}
        <circle
          cx="24"
          cy="26.5"
          r="13.5"
          fill="#FFF7E2"
          stroke={INK}
          strokeWidth="2.1"
        />
        <CharacterFace cx={24} cy={27} scale={0.98} mood="fresh" />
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
  const customArt = renderCustomFoodCharacter(emoji, name, mood);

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
